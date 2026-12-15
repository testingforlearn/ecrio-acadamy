export const ECOSYSTEM_PARTNERS = [
  { name: 'Intel', tag: 'Edge AI Silicon' },
  { name: 'Qualcomm', tag: 'Snapdragon & 5G' },
  { name: 'NVIDIA', tag: 'Jetson & TensorRT' },
  { name: 'Canonical', tag: 'Ubuntu Core Edge' },
  { name: 'Edgecore Networks', tag: 'Private 5G Gateways' },
  { name: '3GPP / GSMA', tag: 'IMS & VoNR Standards' },
];

export const ACADEMY_STATS = [
  { value: '18+', label: 'Hands-On SDK Labs', detail: 'iota-e, iota-dm & iota-dg sandboxes' },
  { value: '4', label: 'Certification Tracks', detail: 'Edge AI, Mobile, XR & IMS Core' },
  { value: '6', label: 'Industry Verticals', detail: 'Oil & Gas, Defense, Manufacturing & more' },
  { value: '98%', label: 'Deployment Readiness', detail: 'Production-tested reference blueprints' },
];

export const LEARNING_TRACKS = [
  {
    id: 'iota-e',
    badge: 'Track 01',
    sdk: 'iota-e',
    title: 'Edge AI Workload Framework',
    subtitle: 'Build & orchestrate open API AI pipelines on Intel, Qualcomm & NVIDIA edge nodes.',
    duration: '6 Weeks • 4 Modules',
    level: 'Intermediate',
    accent: 'cyan',
    outcomes: [
      'ONNX model plug-in architecture for Vision & SLMs',
      'Automated alert routing & edge gateway orchestration',
      'Integrated IMS, VoLTE/VoNR & Push-to-Talk triggers',
    ],
  },
  {
    id: 'iota-dm',
    badge: 'Track 02',
    sdk: 'iota-dm',
    title: 'Mobile AI & Frontline SDK',
    subtitle: 'Deliver on-device Small Language Models and mission-critical voice/video on Android.',
    duration: '5 Weeks • 4 Modules',
    level: 'Intermediate',
    accent: 'blue',
    outcomes: [
      'On-device SLM inference without cloud latency',
      'Human-machine interaction & voice command workflows',
      'Embedded VoIP, PTT, SMS & RCS client integration',
    ],
  },
  {
    id: 'iota-dg',
    badge: 'Track 03',
    sdk: 'iota-dg',
    title: 'Smart Glass & XR AI SDK',
    subtitle: 'Design hands-free visual inspection, spatial overlays & voice-guided field operations.',
    duration: '4 Weeks • 3 Modules',
    level: 'Advanced',
    accent: 'indigo',
    outcomes: [
      'Real-time telemetry HUD & hazard alert overlays',
      'Resilient disconnected-edge inference pipelines',
      'Hands-free Push-to-Talk & remote expert video',
    ],
  },
  {
    id: 'comms-5g',
    badge: 'Track 04',
    sdk: '3GPP IMS / 5G',
    title: 'Real-Time Comms & Private 5G',
    subtitle: 'Master standards-compliant IMS server suites, VoNR, and Network-in-a-Box deployments.',
    duration: '6 Weeks • 5 Modules',
    level: 'Foundations to Pro',
    accent: 'emerald',
    outcomes: [
      '3GPP/GSMA IMS core & SIP signaling architecture',
      'Private 4G/5G tactical & industrial deployment patterns',
      'M2M & HMI escalation from Edge AI events to human action',
    ],
  },
];

export const COURSES = [
  {
    id: 'ec-101',
    title: 'Foundations of Connected Edge AI & Open APIs',
    category: 'Edge AI (iota-e)',
    level: 'Foundations',
    duration: '12 Hours • 4 Labs',
    format: 'Self-Paced + Sandbox',
    sdk: 'iota-e',
    price: 'Free Open Track',
    summary:
      'Understand how Ecrio unifies Edge AI inferencing with mission-critical real-time communications across industrial private networks.',
    tags: ['iota-e', 'Edge Architecture', 'ONNX', 'Open APIs'],
    syllabus: [
      'Module 1: Anatomy of Connected Edge Infrastructure & Private 5G',
      'Module 2: Setting up the iota-e Workload SDK on Linux & Ubuntu Core',
      'Module 3: Loading ONNX Computer Vision & SLM Plug-ins',
      'Module 4: Lab — Triggering Real-Time Alerts from Edge Telemetry',
    ],
  },
  {
    id: 'ec-201',
    title: 'Computer Vision & Predictive Maintenance on Edge Gateways',
    category: 'Edge AI (iota-e)',
    level: 'Intermediate',
    duration: '24 Hours • 6 Labs',
    format: 'Live Lab + Cohort',
    sdk: 'iota-e',
    price: 'Included in Pro',
    summary:
      'Deploy hardware-accelerated safety, defect inspection, and anomaly detection workloads on Intel, Qualcomm, and NVIDIA Jetson nodes.',
    tags: ['NVIDIA Jetson', 'Intel OpenVINO', 'Computer Vision', 'iota-e'],
    syllabus: [
      'Module 1: Hardware Acceleration Profiles (Intel, Qualcomm, NVIDIA)',
      'Module 2: Multi-Stream RTSP Video Ingestion & Frame Routing',
      'Module 3:PPE Compliance & Perimeter Hazard Detection Models',
      'Module 4: Connecting AI Events to IMS Alert Dispatchers',
    ],
  },
  {
    id: 'ec-202',
    title: 'On-Device Small Language Models (SLMs) for Android Frontline',
    category: 'Mobile SDK (iota-dm)',
    level: 'Intermediate',
    duration: '20 Hours • 5 Labs',
    format: 'Live Lab + Sandbox',
    sdk: 'iota-dm',
    price: 'Included in Pro',
    summary:
      'Build offline-resilient Android field apps powered by quantized SLMs, voice interfaces, and instant Push-to-Talk escalation.',
    tags: ['iota-dm', 'Android SDK', 'SLM', 'PTT / VoIP'],
    syllabus: [
      'Module 1: Quantized SLM Execution on Mobile NPUs',
      'Module 2: Integrating iota-dm Voice & Multimodal Queries',
      'Module 3: Embedding Low-Latency PTT, VoLTE & RCS Messaging',
      'Module 4: Capstone — Offline Field Technician Copilot App',
    ],
  },
  {
    id: 'ec-301',
    title: 'Hands-Free XR Workflows & Smart Glass Overlays',
    category: 'Smart Glass XR (iota-dg)',
    level: 'Advanced',
    duration: '18 Hours • 4 Labs',
    format: 'Bootcamp + Hardware Kit',
    sdk: 'iota-dg',
    price: 'Certification Track',
    summary:
      'Engineer voice-driven smart glass applications for hazardous oil & gas, defense, and manufacturing maintenance workflows.',
    tags: ['iota-dg', 'Smart Glasses', 'XR HUD', 'Hands-Free PTT'],
    syllabus: [
      'Module 1: Smart Glass UX Principles for High-Noise Industrial Sites',
      'Module 2: Streaming Real-Time Sensor Overlays via iota-dg',
      'Module 3: Remote Expert Video & Annotated Telemetry Sharing',
      'Module 4: Resilience Testing Under Intermittent Private 5G',
    ],
  },
  {
    id: 'ec-204',
    title: '3GPP IMS, VoLTE/VoNR & Mission-Critical PTT Engineering',
    category: '5G & IMS Comms',
    level: 'Intermediate',
    duration: '22 Hours • 6 Labs',
    format: 'Instructor-Led + Lab',
    sdk: '3GPP IMS',
    price: 'Certification Track',
    summary:
      'Master standards-compliant IMS server orchestration, SIP call flows, QoS prioritization, and Network-in-a-Box deployments.',
    tags: ['3GPP IMS', 'VoNR / VoLTE', 'Private 5G', 'SIP'],
    syllabus: [
      'Module 1: 3GPP / GSMA IMS Core & Private Cellular Integration',
      'Module 2: Configuring VoLTE, VoNR, SMS & RCS Server Suites',
      'Module 3: Mission-Critical Push-to-Talk (MCPTT) Floor Control',
      'Module 4: Network-in-a-Box Emergency First Responder Simulation',
    ],
  },
  {
    id: 'ec-105',
    title: 'Weekend Hackathon: AI Insight to Human Action Pipeline',
    category: 'Workshops & Labs',
    level: 'Foundations',
    duration: '2 Days • Intensive',
    format: 'Live Workshop',
    sdk: 'Full iota Suite',
    price: 'Open Registration',
    summary:
      'Hands-on weekend sprint connecting an edge camera anomaly directly to an Android device and smart glass Push-to-Talk alert.',
    tags: ['iota-e', 'iota-dm', 'iota-dg', 'End-to-End'],
    syllabus: [
      'Day 1 AM: Spinning up the Ecrio Cloud Edge Sandbox',
      'Day 1 PM: Vision Trigger -> IMS Alert Payload Routing',
      'Day 2 AM: Mobile & Glass Client Alert Rendering + PTT Response',
      'Day 2 PM: Live Demo Showcase & Ecrio Digital Badge Award',
    ],
  },
];

export const CAPSTONE_LABS = [
  {
    id: 'lab-safety',
    badge: 'Industrial Safety Lab',
    title: 'Worker Safety & Hazard Vision Node',
    sdk: 'iota-e + Edge Gateway',
    hardware: 'NVIDIA Jetson / Intel Edge + IP Camera',
    description:
      'Detect PPE violations, restricted-zone entries, or thermal spikes at the edge and automatically trigger multi-channel emergency alerts.',
    metrics: ['< 45ms local inference', 'Zero cloud dependency', 'Auto PTT dispatch'],
  },
  {
    id: 'lab-mobile',
    badge: 'Field Operations Lab',
    title: 'AI Field Responder Mobile Companion',
    sdk: 'iota-dm + Android NPU',
    hardware: 'Ruggedized Android + Private 5G SIM',
    description:
      'Equip utility and oil & gas technicians with an on-device SLM diagnostic assistant paired with carrier-grade VoNR and Push-to-Talk.',
    metrics: ['Offline SLM manuals', 'VoLTE / VoNR ready', 'RCS rich incident cards'],
  },
  {
    id: 'lab-glass',
    badge: 'XR & Wearables Lab',
    title: 'Hands-Free Smart Glass Inspection',
    sdk: 'iota-dg + XR Headset',
    hardware: 'Enterprise Smart Glasses + Edge Node',
    description:
      'Stream step-by-step assembly verification, live machine telemetry HUDs, and instant remote-expert video calls completely hands-free.',
    metrics: ['Voice-first UI', 'Live telemetry HUD', 'Low-bandwidth resilient'],
  },
  {
    id: 'lab-5g',
    badge: 'Defense & First Responder Lab',
    title: 'Private 5G Network-in-a-Box Comms',
    sdk: 'Ecrio IMS + MCPTT Core',
    hardware: 'Edgecore Gateway + Canonical Ubuntu',
    description:
      'Stand up a self-contained tactical communications bubble with automated edge sensor triage and coordinated command-and-control voice.',
    metrics: ['3GPP / GSMA compliant', '5-min rapid deploy', 'Encrypted tactical PTT'],
  },
];

export const AUDIENCE_TABS = {
  enterprise: {
    title: 'Enterprise & System Integrator Bootcamps',
    subtitle:
      'Accelerate deployment velocity for engineering, telecom, and industrial field teams adopting the Ecrio iota suite.',
    highlights: [
      'Custom private cohorts tailored to your vertical (Manufacturing, Energy, Defense, Retail, Healthcare)',
      'Dedicated cloud-hosted Edge AI + IMS sandbox environments for up to 50 engineers',
      'Architecture design reviews with Ecrio Cupertino solutions architects',
      'Verifiable Ecrio Certified Engineer (ECE) credentials for partner readiness',
    ],
    cta: 'Schedule Enterprise Cohort',
  },
  university: {
    title: 'University Labs, Curriculum & Student Innovation',
    subtitle:
      'Bridge academic research and real-world Edge AI & 5G telecommunications with ready-to-teach lab modules and SDK licenses.',
    highlights: [
      'Turnkey semester lab manuals covering Edge AI, ONNX SLMs, and 3GPP IMS protocols',
      'Academic SDK sandbox access for capstone projects, hackathons, and graduate research',
      'Faculty enablement workshops and guest lectures from Ecrio engineers',
      'Student competition tracks for autonomous edge safety & XR communications',
    ],
    cta: 'Request Academic Partnership',
  },
  certification: {
    title: 'Ecrio Certified Engineer (ECE) Accreditation',
    subtitle:
      'Validate practical mastery through scenario-based lab exams rather than rote multiple-choice tests.',
    highlights: [
      '3 Specialty Credentials: ECE-Edge (iota-e), ECE-Mobile (iota-dm), ECE-XR (iota-dg)',
      'Proctored practical deployment inside a live simulated Private 5G + Edge cluster',
      'Shareable digital badge & cryptographic verification ID for LinkedIn and partner portals',
      'Priority access to Ecrio developer previews and ecosystem hardware testbeds',
    ],
    cta: 'View Certification Exam Guide',
  },
};

export const TESTIMONIALS = [
  {
    quote:
      'Ecrio Academy cut our system integration ramp-up time in half. Our engineers went from reading SDK docs to deploying an iota-e vision pipeline on NVIDIA edge nodes in two weeks.',
    name: 'Marcus Vance',
    role: 'Principal Edge Architect, Industrial Automation Partner',
    vertical: 'Manufacturing',
  },
  {
    quote:
      'The hands-on Private 5G Network-in-a-Box and IMS labs gave our field comms team rare practical experience connecting automated AI alerts directly to Push-to-Talk dispatch.',
    name: 'Elena Rostova',
    role: 'Director of Tactical Communications',
    vertical: 'Defense & First Responders',
  },
  {
    quote:
      'Integrating Ecrio Academy lab kits into our graduate telecommunications and Edge AI course transformed how students understand real-time HMI and on-device SLMs.',
    name: 'Dr. Aravind Krishnan',
    role: 'Professor of Embedded Systems & 5G Networks',
    vertical: 'University Partner',
  },
];

export const FAQS = [
  {
    q: 'Who is Ecrio Academy designed for?',
    a: 'Ecrio Academy serves embedded & AI engineers, Android/XR developers, telecom & Private 5G architects, enterprise system integrators, and university engineering programs building with Edge AI and mission-critical communications.',
  },
  {
    q: 'Do I need physical NVIDIA, Intel, or smart glass hardware to start?',
    a: 'No. Every foundational and intermediate track includes cloud-hosted Ecrio Sandbox access with pre-configured edge nodes, Android emulators, and simulated 3GPP IMS cores. Physical hardware kit blueprints are also provided for on-site labs.',
  },
  {
    q: 'How do Ecrio Academy tracks align with Ecrio products (iota-e, iota-dm, iota-dg)?',
    a: 'Each learning pathway maps directly to Ecrio’s production SDKs: iota-e for Edge AI workloads on edge gateways, iota-dm for Android mobile SLMs & comms, iota-dg for hands-free smart glasses/XR, and Ecrio’s standards-compliant IMS server suite.',
  },
  {
    q: 'Can this Ecrio Academy experience be embedded directly into ecrio.com?',
    a: 'Yes! This React template is built as a modular, self-contained page architecture with scoped styles and structured data files so it can be mounted directly at ecrio.com/academy or hosted on academy.ecrio.com.',
  },
  {
    q: 'Do graduates receive an official certification?',
    a: 'Yes. Completing a track and passing the practical lab evaluation awards an official Ecrio Certified Engineer (ECE) digital credential with a unique verification ID.',
  },
];
