export type ProjectDomain =
  | "spatial-xr"
  | "hci-systems"
  | "interactive-narrative"
  | "physical-ai";

export type FeaturedSpreadVariant =
  | "cinema-wide"
  | "split-hardware"
  | "spatial-frame"
  | "triptych-process"
  | "editorial-offset";

export interface ProjectArtifact {
  src: string;
  caption: string;
  label: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  partner: string;
  year: string;
  domain: ProjectDomain;
  domainLabel: string;
  role: string;
  tagline: string;
  outcome: string;
  problem: string;
  description: string;
  contributions?: string;
  highlights: string[];
  stack: string[];
  image: string;
  video?: string;
  hideControls?: boolean;
  youtubeId?: string;
  demo?: string;
  github?: string;
  gallery?: ProjectArtifact[];
  featured?: boolean;
  spreadVariant?: FeaturedSpreadVariant;
  /** Extensible fields reserved for future Physical AI / robotics / complex system case studies */
  hardwareStack?: string[];
  architectureNotes?: string[];
}

export interface ExperienceEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  relatedProjectIds: string[];
}

export interface EducationEntry {
  period: string;
  degree: string;
  institution: string;
  detail: string;
  logo?: string;
  logoDark?: string;
  logoAlt?: string;
}

export interface CapabilityPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  tools: string[];
  projectIds: string[];
}

export const navLinks = [
  { name: "Selected Work", href: "#work", id: "work" },
  { name: "Archive", href: "#archive", id: "archive" },
  { name: "Practice", href: "#practice", id: "practice" },
  { name: "Contact", href: "#contact", id: "contact" },
] as const;

export const identity = {
  monogram: "SHAWN.REALITY",
  name: "Shawn Gao",
  location: "Vancouver, BC",
  coordinates: "49.28°N 123.12°W",
  disciplines: [
    "HCI Full-stack Developer",
    "Full-stack Designer",
    "Physical AI Product Manager",
  ],
  headlineLead: "Designing interfaces where human intent meets",
  headlineAccent: "spatial & intelligent",
  headlineTail: "systems.",
  statement:
    "Interdisciplinary practitioner spanning Human–Computer Interaction, Full-stack Design, Software Engineering, and Embodied Intelligence. Translating complex technical architectures into intuitive, tactile products—from spatial simulations and haptic hardware to full-stack interactive systems.",
  aboutPortrait: "/assets/about-pic.png",
  aboutNarrative: [
    "I operate across the full arc of interactive systems: product framing, interaction design, software architecture, and real-time implementation. Whether prototyping spatial workflows on Vision Pro and Meta Quest, training computer vision models paired with microcontroller haptics, or engineering modular Unity and web stacks, my focus stays constant—making complex machines legible and effortless for humans.",
    "Trained in Computer Science & Engineering (B.Eng., Hefei University of Technology) and Digital Media (Master of Digital Media, Centre for Digital Media — joint program of UBC, SFU, ECUAD, and BCIT), I bridge design thinking and production engineering across VR/AR, robotics, web platforms, and AI/ML.",
  ],
  pillars: [
    {
      index: "01",
      title: "Human–Computer & Robot Interaction",
      detail: "Gesture perception, haptic feedback hardware, spatial ergonomics, and intuitive control loops.",
    },
    {
      index: "02",
      title: "Full-Stack Design & Engineering",
      detail: "From Figma flows and UX research to modular C#, TypeScript, Swift, and Python architectures.",
    },
    {
      index: "03",
      title: "Physical AI & Product Systems",
      detail: "Connecting human mental models with real-time simulation, perception pipelines, and embodied devices.",
    },
  ],
  socials: {
    linkedin: "https://linkedin.com/in/shawngaosde",
    github: "https://github.com/Bmeng233",
    email: "shawngaosde@outlook.com",
  },
  cvPath: "/assets/Shawn_Gao_CV.pdf",
};

export const projects: Project[] = [
  {
    id: "vr-automotive-training-simulator",
    index: "01",
    title: "VR Automotive Training Simulator",
    subtitle: "High-Voltage EV Battery Maintenance in Virtual Reality",
    partner: "Vancouver Community College · CDM",
    year: "2024 – 2025",
    domain: "spatial-xr",
    domainLabel: "Spatial & XR",
    role: "Lead VR Developer & Systems Architect",
    tagline:
      "Hazard-free VR training simulation translating high-voltage EV service manuals into tactile spatial workflows.",
    outcome: "Modular Observer-pattern VR architecture & CI pipeline delivered for VCC Automotive Services",
    problem:
      "Physical electric vehicle battery servicing carries severe risks of electrocution, thermal injury, and fire—requiring heavy instructor oversight as Canada transitions toward zero-emission vehicles by 2035.",
    description: `The Virtual Reality (VR) simulation developed for Vancouver Community College's Automotive Services represents a training tool tailored to electric vehicle (EV) maintenance and repair. Aligned with Canada's push toward zero-emission vehicles by 2035, it addresses the critical need for skilled EV technicians.

Crafted using Unity for the Oculus Quest series, the simulation provides an immersive environment where students safely practice the procedures involved in replacing and servicing high-voltage EV batteries—circumventing the safety constraints and instructor bottlenecks of physical lab training.`,
    contributions: `As Lead Developer, I designed the simulation's modular software architecture for long-term scalability across future vehicle models and curricula. I refactored core systems around the Observer pattern with a clean inheritance hierarchy to decouple modules, reduce regression bugs, and accelerate feature iteration.

Beyond engineering, I partnered closely with UX designers to translate technical maintenance manuals into intuitive spatial key mappings and step-by-step interaction flows, while managing Git branching strategy and CI workflows across the team.`,
    highlights: [
      "Architected decoupled Observer-pattern & class-inheritance simulation framework for multi-vehicle extensibility",
      "Collaborated with UX designers to translate technical EV manuals into intuitive spatial interaction flows",
      "Established Git branching workflows and CI pipelines for reliable cross-functional delivery on Oculus Quest",
    ],
    stack: ["Unity", "C#", "Oculus Quest", "XR Interaction Toolkit", "Observer Pattern", "Git CI/CD"],
    image: "/assets/simulator-pic.png",
    youtubeId: "V8UiYhWwvo0",
    featured: true,
    spreadVariant: "cinema-wide",
  },
  {
    id: "hci-hand-gesture-haptics",
    index: "02",
    title: "Hands Force-Feedback HCI System",
    subtitle: "Real-Time Computer Vision & Exoskeleton Haptic Glove",
    partner: "B.Eng. Graduation Thesis · Research",
    year: "2022",
    domain: "hci-systems",
    domainLabel: "HCI & Systems",
    role: "Researcher, Hardware & CV Engineer",
    tagline:
      "Closed-loop human-computer interface fusing YOLO-v5 gesture recognition with ESP32 servo force-feedback gloves.",
    outcome: "+15% visual recognition accuracy · Real-time force feedback integrated in Half-Life: Alyx",
    problem:
      "Conventional VR controllers abstract hand intent into triggers and buttons, breaking natural dexterity and omitting physical resistance when grasping virtual objects.",
    description: `Developed as my Computer Science graduation thesis, this research system integrates real-time computer vision with wearable force-feedback hardware to create a cohesive tactile VR interface.

The perception pipeline leverages a tuned YOLO-v5 model in Python for custom real-time hand gesture recognition, paired with a custom-built haptic exoskeleton glove adapted from the OpenGlove project and driven by an ESP32 microcontroller. I interfaced the hardware directly with Meta Quest and Half-Life: Alyx, reconstructing hand skeleton kinematics in real time and actuating physical finger resistance synchronized with in-game object contact.`,
    contributions: `Led the entire end-to-end research and engineering stack: dataset tuning and hyperparameter optimization for YOLO-v5 (+15% visual recognition accuracy), fabrication and firmware integration of servo-actuated ESP32 haptic gloves, VR skeletal telemetry bridging for Meta Quest, and authorship of a comprehensive graduation thesis analyzing system latency, usability, and implications for tactile human-machine interaction.`,
    highlights: [
      "Tuned YOLO-v5 visual gesture recognition pipeline in Python, improving recognition accuracy by 15%",
      "Fabricated & interfaced servo-driven haptic feedback glove using OpenGlove and ESP32 microcontroller",
      "Reconstructed real-time hand kinematics with physical force resistance inside Half-Life: Alyx on Meta Quest",
    ],
    stack: ["Python", "YOLO-v5", "Computer Vision", "ESP32", "OpenGlove", "Meta Quest"],
    hardwareStack: ["ESP32 Microcontroller", "MG90S Micro Servos", "Tendon Force-Feedback Exoskeleton", "Meta Quest"],
    image: "/assets/HCI-pic.png",
    video: "/assets/hic-vid2k.mp4",
    hideControls: false,
    featured: true,
    spreadVariant: "split-hardware",
  },
  {
    id: "enchantia-visionos",
    index: "03",
    title: "Enchantia",
    subtitle: "Spatial Floral Arrangement Simulator for Apple Vision Pro",
    partner: "Personal Spatial Product · visionOS",
    year: "2024",
    domain: "spatial-xr",
    domainLabel: "Spatial & XR",
    role: "Lead Front-End & Spatial UX Developer",
    tagline:
      "Native visionOS spatial computing application bringing tactile botanical arrangement into physical living spaces.",
    outcome: "Scalable SwiftUI + RealityKit MVVM architecture with natural direct-pinch floral manipulation",
    problem:
      "Early spatial computing apps frequently transplant 2D windows into 3D space without honoring architectural lighting, ergonomic reach, or natural hand semantics.",
    description: `Enchantia is a spatial floral arrangement simulator built natively for Apple Vision Pro using visionOS, SwiftUI, and RealityKit. Users browse botanical species, propagate stems, customize vessels, and compose virtual arrangements directly on real-world tables and shelves.

Designed to blend calmly into domestic interiors, Enchantia emphasizes spatial presence, direct hand ergonomics, and serene material craft rather than noisy floating menus.`,
    contributions: `As lead front-end developer, I established the project's MVVM architecture across SwiftUI and RealityKit to maintain a clean, scalable codebase. Working alongside designers in Figma and Jira, I shaped the spatial interface hierarchy and implemented intuitive hand-gesture manipulation that mirrors the physical rhythm of selecting, rotating, and placing real blooms.`,
    highlights: [
      "Established clean MVVM architecture bridging SwiftUI spatial windows with RealityKit 3D volumetric entities",
      "Engineered natural direct-manipulation gesture interactions tailored to Apple Vision Pro hand ergonomics",
      "Collaborated via Figma & Jira to harmonize spatial glass materiality with domestic living environments",
    ],
    stack: ["visionOS", "Swift", "SwiftUI", "RealityKit", "MVVM", "Figma"],
    image: "/assets/Enchantia-pic.jpg",
    video: "/assets/enchantia-vid.mp4",
    featured: true,
    spreadVariant: "spatial-frame",
  },
  {
    id: "mr-game-yumebau",
    index: "04",
    title: "MR Mini-Golf with Yumebau",
    subtitle: "Room-Scale Passthrough Spatial Meshing & Procedural Gameplay",
    partner: "Yumebau Inc. · Academic-Industry Partnership",
    year: "2024",
    domain: "spatial-xr",
    domainLabel: "Spatial & XR",
    role: "Unity MR Developer",
    tagline:
      "Mixed reality mini-golf that scans physical rooms via passthrough meshing to generate playable courses across real furniture.",
    outcome: "10+ physical gameplay mechanics & Factory-pattern procedural obstacle generator shipped with Yumebau",
    problem:
      "Every physical living room has unpredictable geometry, furniture heights, and walkable space—making deterministic spatial level design impossible without procedural geometry and resilient mapping.",
    description: `Built in an academic-industry partnership with Yumebau Inc., this mixed reality mini-golf experience transforms real scanned environments into live gameplay arenas on Meta Quest. Leveraging passthrough and environmental spatial meshing, courses adapt directly onto floors, walls, and surrounding furniture.`,
    contributions: `As Unity MR Developer, I engineered over 10 distinct gameplay and obstacle mechanics with varied physical behaviors, built a modular Factory-pattern obstacle spawning architecture to support procedural roguelike course generation and rapid QA testing, and collaborated directly with Yumebau's internal engine tooling team to diagnose a critical spatial mapping bug and author technical documentation.`,
    highlights: [
      "Developed 10+ physically diverse obstacle mechanics & user interaction logic in Unity for Meta Quest",
      "Refactored modular Factory-pattern obstacle spawning to enable procedural room-adaptive levels",
      "Diagnosed a critical internal spatial mapping bug and co-authored engine tooling documentation",
    ],
    stack: ["Unity", "C#", "Meta Quest Passthrough", "Spatial Meshing", "Factory Pattern", "Procedural Gen"],
    image: "/assets/yumebau-pic.png",
    gallery: [
      {
        src: "/assets/yumebau-pic.png",
        label: "01 / Playtesting",
        caption: "Live Meta Quest passthrough testing session with team and industry stakeholders.",
      },
      {
        src: "/assets/yumebau-pic-1.png",
        label: "02 / Spatial Meshing",
        caption: "Environmental grid occupancy mapping, Voronoi obstacle distribution, and real-room passthrough course generation.",
      },
      {
        src: "/assets/yumebau-pic-ux.png",
        label: "03 / UX & Scorecard System",
        caption: "Tactile mini-golf scorecard, typography studies, and modular control interface explorations.",
      },
    ],
    featured: true,
    spreadVariant: "triptych-process",
  },
  {
    id: "muralview-ar",
    index: "05",
    title: "MuralView AR",
    subtitle: "Urban Street-Art Archival & Unobstructed Mobile AR Guide",
    partner: "Centre for Digital Media · Mobile AR",
    year: "2023",
    domain: "spatial-xr",
    domainLabel: "Spatial & XR",
    role: "AR Application Developer",
    tagline:
      "Mobile augmented reality companion that restores obstructed street murals and unlocks layered artist storytelling.",
    outcome: "+30% real-time AR image recognition accuracy via raw target-data optimization",
    problem:
      "Public murals are frequently blocked by parked vehicles, scaffolding, or weathering, separating viewers from both the full artwork and the artist's cultural context.",
    description: `MuralView AR elevates urban mural tours by pairing physical street art with a resilient digital preservation layer on Android. Built with Unity and Vuforia Engine, the app recognizes real-world murals even under partial physical obstruction, revealing complete archival artwork alongside interactive narrative insights from the artists.

Beyond live tours, the platform establishes a digital archive that preserves ephemeral murals for remote audiences long after walls are repainted or weathered.`,
    contributions: `Utilized the Vuforia Engine SDK for rapid agile prototyping and mobile deployment on Android. Processed raw image-target data, debugged tracking drift under outdoor lighting variations, and increased real-time AR image recognition accuracy by 30%.`,
    highlights: [
      "Increased real-time AR image recognition accuracy by 30% through raw target processing & tuning",
      "Engineered unobstructed digital overlay layer allowing viewers to inspect obscured street murals",
      "Delivered rapid agile prototypes on Android using Unity and Vuforia Engine SDK",
    ],
    stack: ["Unity", "C#", "Vuforia Engine", "Android AR", "Computer Vision", "Agile"],
    image: "/assets/muralviewar-pic.png",
    video: "/assets/MuralViewAR.mp4",
    youtubeId: "pHgnSxi_m_A",
    featured: true,
    spreadVariant: "editorial-offset",
  },
  {
    id: "scenesynth-mr",
    index: "06",
    title: "SceneSynth MR",
    subtitle: "Prompt-Driven AI Music Creation in Mixed Reality",
    partner: "Centre for Digital Media · 4-Week Sprint",
    year: "2024",
    domain: "spatial-xr",
    domainLabel: "Spatial & XR",
    role: "Lead Developer",
    tagline:
      "Mixed reality portal experience on Meta Quest where text & mood prompts generate spatial soundscapes and collectible companions.",
    outcome: "End-to-end passthrough MR portal & generative audio prototype delivered in 4 weeks",
    problem:
      "AI music tools are typically confined to flat text boxes, missing the multisensory spatial delight that makes musical creation social and emotionally resonant.",
    description: `SceneSynth MR reimagines AI music creation inside Meta Quest passthrough. Users open a spatial doorway from their physical room into a reactive virtual sanctuary, entering text or mood prompts to generate music accompanied by responsive MR visuals and collectible mascots tailored to each track's mood.

Delivered in a focused four-week sprint, the prototype demonstrates how real-time passthrough portals and generative AI can fuse into a shared social creative canvas.`,
    contributions: `As lead developer, I architected the core interactive loop, integrated Meta Quest passthrough portal rendering, implemented the prompt-to-audio generation workflow, and optimized shaders and scene performance for smooth standalone Quest framerates.`,
    highlights: [
      "Engineered seamless Meta Quest passthrough portal bridging physical rooms and reactive 3D scenes",
      "Built prompt & emotion-driven spatial UI coupled with music generation and dynamic mascots",
      "Shipped complete interactive MR prototype from concept to Quest build in 4 weeks",
    ],
    stack: ["Unity", "C#", "Meta Quest", "Passthrough Portals", "Generative Audio", "URP"],
    image: "/assets/SceneSynthMR-pic2.png",
    youtubeId: "SkPFdLPHZHc",
    gallery: [
      {
        src: "/assets/SceneSynthMR-pic2.png",
        label: "01 / Passthrough Portal",
        caption: "Real-world room visible through the spatial doorway alongside prompt-driven floating UI.",
      },
      {
        src: "/assets/SceneSynthMR-pic3.jpg",
        label: "02 / Prompt & Mood UI",
        caption: "Spatial prompt editor allowing natural text and emotional emoji selection.",
      },
      {
        src: "/assets/SceneSynthMR-pic1.png",
        label: "03 / Unity Architecture",
        caption: "Portal stencil shader configuration, spatial audio manager, and scene hierarchy in Unity URP.",
      },
    ],
  },
  {
    id: "cubus",
    index: "07",
    title: "Cubus",
    subtitle: "Cubism-Inspired Hand-Tracked Spatial Puzzle",
    partner: "Personal Project · VR/MR Prototype",
    year: "2022",
    domain: "spatial-xr",
    domainLabel: "Spatial & XR",
    role: "Solo Designer & Developer",
    tagline:
      "Minimalist Zen spatial puzzle for Oculus Quest where players assemble Cubist geometric forms directly with bare hands.",
    outcome: "6+ playable levels with dual hand-tracking & controller spatial UI shipped in 1 week",
    problem:
      "Many VR puzzle games overload players with tutorials and complex bindings instead of letting direct spatial affordances teach the rules.",
    description: `Inspired by the Cubism art movement, Cubus is an independent VR puzzle prototype for Oculus Quest. Players manipulate chromatic geometric blocks to construct increasingly intricate 3D compositions inside a calm, minimalist space underscored by serene ambient audio.`,
    contributions: `As solo designer and developer, I designed the visual identity, spatial UI, level progression, and dual-input interaction layer supporting both Oculus Quest optical hand tracking and touch controllers—shipping 6+ polished levels within a single week.`,
    highlights: [
      "Designed & deployed spatial UI supporting seamless switching between optical hand tracking and controllers",
      "Crafted minimalist Cubist aesthetic and 6+ progressive spatial puzzle levels in 1 week",
      "Sole ownership across interaction design, Unity C# implementation, and Quest deployment",
    ],
    stack: ["Unity", "C#", "Oculus Quest", "Hand Tracking", "Spatial UI", "Level Design"],
    image: "/assets/cubus-pic2.png",
    youtubeId: "3QA-nQHfKX0",
    gallery: [
      {
        src: "/assets/cubus-pic2.png",
        label: "01 / Visual Identity",
        caption: "Geometric spatial brand mark inspired by isometric projection and Cubist planes.",
      },
    ],
  },
  {
    id: "root-os",
    index: "08",
    title: "Root OS",
    subtitle: "Interactive Operating System Simulation & Playable Desktop Interface",
    partner: "Personal Project · Web & Game Prototype",
    year: "2024",
    domain: "hci-systems",
    domainLabel: "HCI & Systems",
    role: "Lead Developer & Systems Designer",
    tagline:
      "Playable custom desktop OS simulation exploring window management, console scripting, and embedded systems architecture.",
    outcome: "Live interactive prototype published on itch.io with multi-window file system & console mechanics",
    problem:
      "Understanding operating system metaphors—file trees, permissions, console commands, and lightweight resource architectures—becomes far more memorable when experienced interactively.",
    description: `Root OS explores custom operating system architecture and interactive desktop interface simulation. Combining systems-level design thinking (lightweight kernel, file system, and modular service abstractions) with a tactile, playable pixel-art desktop environment featuring draggable windows, document viewers, and terminal console puzzles, Root OS bridges systems engineering with playful UI/UX craft.`,
    contributions: `As lead developer, I architected the core OS simulation components—window manager, file hierarchy, console interpreter, and lightweight system architecture—balancing low-overhead performance with responsive interactive usability.`,
    highlights: [
      "Architected custom multi-window desktop simulation with file explorer, PDF viewer, and live console",
      "Designed lightweight modular OS abstractions prioritizing responsiveness and clean UI/UX metaphors",
      "Published playable interactive release on itch.io",
    ],
    stack: ["JavaScript", "Web", "OS Simulation", "UI/UX Systems", "Architecture"],
    image: "/assets/rootOS-pic.png",
    demo: "https://chocolate-kami.itch.io/root-user",
    gallery: [
      {
        src: "/assets/rootOS-pic.png",
        label: "01 / Desktop Shell",
        caption: "Custom Root OS desktop environment with file system icons and taskbar chrome.",
      },
      {
        src: "/assets/rootos-pic2.jpg",
        label: "02 / Multi-Window Runtime",
        caption: "Concurrent file browser, Python decoding script, console, and document windows.",
      },
    ],
  },
  {
    id: "ecoguardian",
    index: "09",
    title: "EcoGuardian",
    subtitle: "Consequence-Driven Environmental Education 3D RPG",
    partner: "Centre for Digital Media · Educational Prototype",
    year: "2023",
    domain: "interactive-narrative",
    domainLabel: "Interactive & Narrative",
    role: "Lead Developer",
    tagline:
      "Interactive 3D Unity RPG teaching young learners environmental stewardship through immediate cause-and-effect scenarios.",
    outcome: "3 branching ecological scenarios architected for cross-platform educational deployment",
    problem:
      "Passive environmental lessons rarely connect abstract conservation concepts to the tangible everyday decisions children make.",
    description: `EcoGuardian is a 3D educational role-playing prototype built in Unity to cultivate environmental stewardship among children. Across three distinct wilderness and community scenarios, players confront practical choices—such as properly extinguishing a campfire—and immediately witness ecological consequences ripple across the environment.

Architected as a cross-platform foundation, the experience is adaptable to web classrooms, mobile devices, AR/VR, and museum installations.`,
    contributions: `As lead developer, I designed the decision-state architecture and implemented the interactive 3D scenarios, character animations, stylized low-poly environmental systems, and integrated educational feedback loops.`,
    highlights: [
      "Implemented 3 interactive consequence-driven scenarios visualizing ecological cause and effect",
      "Engineered modular Unity 3D scene & dialogue state system suited for multi-platform educational rollout",
      "Integrated environmental curriculum cleanly into low-friction narrative UI for young learners",
    ],
    stack: ["Unity", "C#", "3D Interaction", "Educational UX", "State Machines"],
    image: "/assets/EcoGuardians2.png",
    video: "/assets/EcoGuardian.mp4",
    youtubeId: "NZLirhEJdHY",
    gallery: [
      {
        src: "/assets/EcoGuardians2.png",
        label: "01 / Decision Loop",
        caption: "In-world ecological choice prompt showing immediate narrative framing.",
      },
      {
        src: "/assets/EcoGuardians.png",
        label: "02 / Environment Craft",
        caption: "Stylized low-poly wilderness diorama built in Unity.",
      },
    ],
  },
  {
    id: "echoes-of-the-gulf",
    index: "10",
    title: "Echoes of The Gulf",
    subtitle: "Historical Narrative RPG on Early Chinese Canadian Heritage",
    partner: "Personal Project · Cultural Heritage Prototype",
    year: "2023",
    domain: "interactive-narrative",
    domainLabel: "Interactive & Narrative",
    role: "Narrative Systems Designer & Developer",
    tagline:
      "Branching-dialogue historical RPG honoring early 20th-century Chinese Canadian settlers at Vancouver's Fisherman's Wharf.",
    outcome: "Historian-vetted branching dialogue engine validated through iterative player testing",
    problem:
      "The lived resilience and everyday community histories of early Chinese immigrants in coastal British Columbia remain underrepresented in interactive media.",
    description: `Echoes of The Gulf is a narrative-driven historical RPG set in early 20th-century Vancouver's Fisherman's Wharf. Through character encounters, branching dialogue trees, and meaningful choices, players step into the untold stories of Chinese immigrants navigating systemic discrimination, cultural dislocation, and enduring community solidarity.`,
    contributions: `Designed the branching dialogue architecture with player-driven consequences, developed character interaction systems, collaborated closely with historians to maintain authentic historical representation, and facilitated user testing sessions to refine narrative pacing and emotional resonance.`,
    highlights: [
      "Engineered branching dialogue tree & character interaction systems with player-driven consequences",
      "Collaborated with historians to preserve cultural accuracy and respectful representation",
      "Led iterative user testing sessions to tune narrative pacing and emotional clarity",
    ],
    stack: ["Unity", "Narrative Systems", "Dialogue Trees", "User Testing", "UX Research"],
    image: "/assets/echoes-pic.png",
    video: "/assets/EchoesoftheGulf.mp4",
    youtubeId: "dkmviB5JpeQ",
  },
];

export const experienceTimeline: ExperienceEntry[] = [
  {
    id: "vcc-vr-dev",
    period: "Sept. 2024 – Jan. 2025",
    role: "Unity VR Developer",
    organization: "Vancouver Community College",
    location: "Vancouver, Canada",
    type: "Industry Internship",
    summary:
      "Architected a scalable VR electric-vehicle training simulator, bridging complex technical service manuals with spatial UX and CI engineering workflows.",
    highlights: [
      "Designed modular VR training simulator architecture enabling high component reusability across curricula.",
      "Collaborated with UX designers to translate EV maintenance manuals into intuitive spatial key mappings and interaction flows.",
      "Refactored core systems with the Observer pattern to decouple modules, reduce bugs, and improve scalability.",
      "Managed Git branching strategy and implemented CI workflows to streamline team collaboration.",
    ],
    relatedProjectIds: ["vr-automotive-training-simulator"],
  },
  {
    id: "yumebau-mr-dev",
    period: "May 2024 – Aug. 2024",
    role: "Unity MR Developer",
    organization: "CDM × Yumebau Inc.",
    location: "Vancouver, Canada",
    type: "Academic–Industry Partnership",
    summary:
      "Engineered room-scale mixed reality gameplay, procedural obstacle generation, and spatial mapping stability for Meta Quest.",
    highlights: [
      "Developed a mixed reality mini-golf experience in Unity focusing on standalone Quest performance and platform compatibility.",
      "Built and refined 10+ physical gameplay mechanics paired with a Factory-pattern modular obstacle generator for procedural roguelike levels.",
      "Partnered with Yumebau's internal engine tooling team to diagnose spatial mapping bugs and author technical documentation.",
    ],
    relatedProjectIds: ["mr-game-yumebau"],
  },
  {
    id: "cdm-ia",
    period: "Sept. 2023 – Apr. 2024",
    role: "Instructional Assistant",
    organization: "Centre for Digital Media",
    location: "Vancouver, Canada",
    type: "Graduate Teaching & Mentorship",
    summary:
      "Mentored multidisciplinary graduate teams in DMED 540: Multi-Platform Media across Unity C# engineering, rapid prototyping, and Agile delivery.",
    highlights: [
      "Facilitated agile cross-platform development and prototype deployment using Unity C#.",
      "Assisted teaching DMED 540: Multi-Platform Media, consulting with student teams on debugging and technical architecture.",
      "Mentored 15+ graduate students and led hands-on workshops on agile workflows and engineering best practices.",
    ],
    relatedProjectIds: ["muralview-ar", "scenesynth-mr", "ecoguardian"],
  },
];

export const educationEntries: EducationEntry[] = [
  {
    period: "Sept. 2023 – Jun. 2025",
    degree: "Master of Digital Media (MDM)",
    institution: "Centre for Digital Media — UBC · SFU · ECUAD · BCIT",
    detail: "Interdisciplinary graduate program uniting computer science, interactive design, and industry product delivery.",
    logo: "/assets/ubc-crest-blue.png",
    logoDark: "/assets/ubc-crest-white.png",
    logoAlt: "The University of British Columbia crest",
  },
  {
    period: "Sept. 2018 – Jul. 2022",
    degree: "B.Eng. Computer Science and Engineering",
    institution: "Hefei University of Technology",
    detail: "Foundation in software architecture, algorithms, computer vision, and embedded HCI systems.",
    logo: "/assets/hfut-emblem.svg",
    logoAlt: "Hefei University of Technology emblem",
  },
];

export const capabilityPillars: CapabilityPillar[] = [
  {
    id: "spatial-engines",
    index: "01",
    title: "Spatial Computing & Real-Time Engines",
    summary:
      "Production VR/MR/AR experiences, passthrough spatial meshing, hand-tracked ergonomics, and custom rendering pipelines.",
    tools: ["Unity (URP / HDRP)", "XR Toolkit", "visionOS", "RealityKit", "Three.js", "Shader Graph / HLSL", "Vuforia"],
    projectIds: [
      "vr-automotive-training-simulator",
      "enchantia-visionos",
      "mr-game-yumebau",
      "muralview-ar",
      "scenesynth-mr",
      "cubus",
    ],
  },
  {
    id: "software-architecture",
    index: "02",
    title: "Full-Stack Software & Systems Architecture",
    summary:
      "Decoupled, maintainable application engineering across desktop, spatial, and modern web platforms with CI/CD discipline.",
    tools: ["C#", "TypeScript", "React / Next.js", "Swift / SwiftUI", "C++", "SQL", "Observer / Factory / MVVM", "Git & CI/CD"],
    projectIds: [
      "vr-automotive-training-simulator",
      "enchantia-visionos",
      "mr-game-yumebau",
      "root-os",
      "ecoguardian",
    ],
  },
  {
    id: "perception-haptics",
    index: "03",
    title: "Perception, Haptics & Physical AI Readiness",
    summary:
      "Bridging machine vision, microcontroller actuation, and closed-loop human-machine control for embodied interactive systems.",
    tools: ["Python", "YOLO-v5", "Computer Vision", "ESP32", "Haptic Feedback", "Hand Kinematics", "Human–Robot Interfaces"],
    projectIds: ["hci-hand-gesture-haptics", "muralview-ar", "scenesynth-mr"],
  },
  {
    id: "product-design",
    index: "04",
    title: "Product Strategy, UX & Technical Leadership",
    summary:
      "Translating messy human workflows and domain manuals into clear interaction models, tested prototypes, and aligned teams.",
    tools: ["Figma", "Interaction Design", "User Testing", "Rapid Prototyping", "Agile / Scrum", "Jira / Notion / Miro"],
    projectIds: [
      "vr-automotive-training-simulator",
      "mr-game-yumebau",
      "enchantia-visionos",
      "echoes-of-the-gulf",
      "cubus",
    ],
  },
];

export const domainFilters: { id: "all" | ProjectDomain; label: string }[] = [
  { id: "all", label: "All Works" },
  { id: "spatial-xr", label: "Spatial & XR" },
  { id: "hci-systems", label: "HCI & Systems" },
  { id: "interactive-narrative", label: "Interactive & Narrative" },
];
