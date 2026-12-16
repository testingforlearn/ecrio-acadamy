// Auto-generated from the official TRACK -> PATHWAY -> COURSE -> MODULE curriculum sheet.

export const CODE_GUIDE = [
  { prefix: 'T', label: 'Track (Subject Area)' },
  { prefix: 'P', label: 'Pathway (Guided Sequence)' },
  { prefix: 'F', label: 'Foundation Course' },
  { prefix: 'E', label: 'Enrichment Course' },
  { prefix: 'S', label: 'Specialisation Course' },
  { prefix: 'M', label: 'Module (Learning Unit)' },
];

export const ECOSYSTEM_PARTNERS = [
  { name: 'Intel OpenVINO', tag: 'Edge Inference & Optimisation' },
  { name: 'Qualcomm AI Runtime', tag: 'On-Device NPU Stack' },
  { name: 'Modular MAX & Mojo', tag: 'High-Performance AI' },
  { name: 'ZEDEDA', tag: 'Edge Fleet Orchestration' },
  { name: 'ROS 2 & PyTorch', tag: 'Robotics & Deep Learning' },
  { name: 'MCP & Unity XR', tag: 'AI Tooling & Spatial UI' },
];

export const MEGA_MENU_GOALS = [
  {
    title: 'Build Applied ML & GenAI Agents',
    sub: 'Machine learning, computer vision & MCP tools',
    route: '/tracks/T01',
  },
  {
    title: 'Deploy High-Performance Edge AI',
    sub: 'Intel OpenVINO, Qualcomm NPU, MAX, Mojo & ZEDEDA',
    route: '/tracks/T02',
  },
  {
    title: 'Engineer Industrial IoT & Embedded',
    sub: 'Microcontrollers, MQTT/Modbus & edge anomaly AI',
    route: '/tracks/T03',
  },
  {
    title: 'Develop Autonomous ROS 2 Robotics',
    sub: 'ROS 2 integration, navigation & sensor fusion',
    route: '/tracks/T04',
  },
  {
    title: 'Create Spatial XR & Smart HMIs',
    sub: 'Unity XR, AR guidance & intelligent assistants',
    route: '/tracks/T05',
  },
  {
    title: 'Ship Backend & Connected Worker Apps',
    sub: 'Production APIs, Android & iota-dm field apps',
    route: '/tracks/T06',
  },
];

export const BEGINNER_SUGGESTIONS = [
  {
    title: 'Start with Python Programming Fundamentals',
    sub: 'Recommended first course (Course F01 • About 2 weeks, 1–2 hours a day)',
    route: '/courses/F01',
  },
  {
    title: 'Browse All Foundation Courses (9)',
    sub: 'Shared prerequisites in Python, Linux, Math, Networking & Git',
    segment: 'Foundation',
  },
  {
    title: 'View Pathway Capstones (18)',
    sub: 'See the real-world systems you will build by the end',
    route: '/capstones',
  },
  {
    title: 'How the 3 Learning Levels Work',
    sub: 'Foundation → Enrichment → Specialisation explained simply',
    scrollTo: 'levels',
  },
];

export const ACADEMY_STATS = [
  { value: '6', label: 'Engineering Tracks', detail: 'AI/ML, Edge HPC, IIoT, Robotics, XR & Software' },
  { value: '18', label: 'Guided Pathways', detail: 'Step-by-step sequences ending in capstones' },
  { value: '41', label: 'Modular Courses', detail: 'Across Foundation, Enrichment & Specialisation' },
  { value: '131', label: 'Ordered Modules', detail: 'Hands-on deliverables with estimated weekly pace' },
];

export const SEGMENT_LEVELS = [
  {
    id: 'Foundation',
    stage: 'Stage 01 • Foundation',
    level: 'Foundational Level',
    codeRange: 'Courses F01 – F09',
    courseCount: 9,
    summary:
      'Builds prerequisite fluency in Python, data processing, mathematics for AI, Linux, networking, software engineering, edge computing, and embedded systems.',
    deliverables: 'CLI tools, sensor dataset cleaning, vector/probability notebooks, Git workflows & microcontroller labs.',
  },
  {
    id: 'Enrichment',
    stage: 'Stage 02 • Enrichment',
    level: 'Intermediate Level',
    codeRange: 'Courses E01 – E13',
    courseCount: 13,
    summary:
      'Bridges core theory to applied domain engineering across deep learning, computer vision, NLP & GenAI, containers, IIoT protocols, ROS 2, XR, and Android.',
    deliverables: 'Evaluated ML/CV models, RAG assistants, Docker Compose services, MQTT/Modbus dashboards & Unity AR scenes.',
  },
  {
    id: 'Specialisation',
    stage: 'Stage 03 • Specialisation',
    level: 'Advanced Level',
    codeRange: 'Courses S01 – S19',
    courseCount: 19,
    summary:
      'Delivers production-ready engineering mastery across OpenVINO, Qualcomm AI Runtime, MAX/Mojo, ZEDEDA, MCP, autonomous robotics, spatial HMI, and connected worker apps.',
    deliverables: 'Benchmarked inference pipelines, ROS 2 integration packages, secure MCP servers, and pathway capstones.',
  },
];

export const TRACKS = [
  {
    "id": "T01",
    "name": "Artificial Intelligence & Machine Learning",
    "subtitle": "Progress from Python, mathematics, and ML fundamentals into applied ML, computer vision, and tool-enabled generative AI agents.",
    "focus": "Applied ML • Computer Vision • GenAI & MCP",
    "pathwayIds": [
      "P01",
      "P02",
      "P03"
    ],
    "courseCount": 17,
    "segmentCounts": {
      "Foundation": 7,
      "Enrichment": 7,
      "Specialisation": 3
    }
  },
  {
    "id": "T02",
    "name": "Edge AI & High-Performance Computing",
    "subtitle": "Engineer optimised edge inference and high-performance AI systems across Intel OpenVINO, Qualcomm AI Runtime, MAX, Mojo, and ZEDEDA.",
    "focus": "OpenVINO • Qualcomm • MAX/Mojo • ZEDEDA",
    "pathwayIds": [
      "P04",
      "P05",
      "P06",
      "P07"
    ],
    "courseCount": 18,
    "segmentCounts": {
      "Foundation": 8,
      "Enrichment": 3,
      "Specialisation": 7
    }
  },
  {
    "id": "T03",
    "name": "Industrial IoT & Embedded Systems",
    "subtitle": "Connect embedded microcontrollers, industrial sensors, and Modbus/MQTT telemetry into resilient edge AI monitoring solutions.",
    "focus": "Embedded • Industrial IoT • Edge Anomaly AI",
    "pathwayIds": [
      "P08",
      "P09",
      "P10"
    ],
    "courseCount": 20,
    "segmentCounts": {
      "Foundation": 9,
      "Enrichment": 7,
      "Specialisation": 4
    }
  },
  {
    "id": "T04",
    "name": "Robotics & Physical AI",
    "subtitle": "Build ROS 2 robotics software, autonomous navigation stacks, and multi-sensor perception systems for physical AI applications.",
    "focus": "ROS 2 • Autonomous Navigation • Sensor Fusion",
    "pathwayIds": [
      "P11",
      "P12",
      "P13"
    ],
    "courseCount": 14,
    "segmentCounts": {
      "Foundation": 7,
      "Enrichment": 4,
      "Specialisation": 3
    }
  },
  {
    "id": "T05",
    "name": "Extended Reality & Human–Machine Interfaces",
    "subtitle": "Create spatial AR interfaces, Unity XR experiences, and intelligent voice- and tool-connected human–machine interfaces.",
    "focus": "Unity XR • Spatial UI • Intelligent HMI",
    "pathwayIds": [
      "P14",
      "P15"
    ],
    "courseCount": 14,
    "segmentCounts": {
      "Foundation": 7,
      "Enrichment": 5,
      "Specialisation": 2
    }
  },
  {
    "id": "T06",
    "name": "Software & Intelligent Application Engineering",
    "subtitle": "Architect production backend APIs, offline-capable Android apps, and connected worker mobile applications with the iota-dm SDK.",
    "focus": "Backend APIs • Android • Connected Worker",
    "pathwayIds": [
      "P16",
      "P17",
      "P18"
    ],
    "courseCount": 16,
    "segmentCounts": {
      "Foundation": 7,
      "Enrichment": 5,
      "Specialisation": 4
    }
  }
];

export const PATHWAYS = [
  {
    "id": "P01",
    "name": "Applied Machine Learning",
    "trackId": "T01",
    "trackName": "Artificial Intelligence & Machine Learning",
    "capstone": "Predictive maintenance model",
    "courseCount": 7,
    "estimatedWeeks": 21,
    "duration": "About 21 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 5,
      "Enrichment": 1,
      "Specialisation": 1
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F02",
        "courseName": "Applied Python & Data Processing",
        "modules": [
          "M01 Data Processing"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Data Processing",
            "raw": "M01 Data Processing"
          }
        ],
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original",
        "estimatedWeeks": 1,
        "duration": "About 1 week, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F05",
        "courseName": "Mathematics for AI & Engineering",
        "modules": [
          "M01 Vectors, matrices and transforms",
          "M02 Probability and descriptive statistics",
          "M03 Optimisation and error metrics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Vectors, matrices and transforms",
            "raw": "M01 Vectors, matrices and transforms"
          },
          {
            "code": "M02",
            "title": "Probability and descriptive statistics",
            "raw": "M02 Probability and descriptive statistics"
          },
          {
            "code": "M03",
            "title": "Optimisation and error metrics",
            "raw": "M03 Optimisation and error metrics"
          }
        ],
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F07",
        "courseName": "Machine Learning Fundamentals",
        "modules": [
          "M01 AI & ML Introduction",
          "M02 Data Preparation",
          "M03 Supervised Learning",
          "M04 Unsupervised Learning"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "AI & ML Introduction",
            "raw": "M01 AI & ML Introduction"
          },
          {
            "code": "M02",
            "title": "Data Preparation",
            "raw": "M02 Data Preparation"
          },
          {
            "code": "M03",
            "title": "Supervised Learning",
            "raw": "M03 Supervised Learning"
          },
          {
            "code": "M04",
            "title": "Unsupervised Learning",
            "raw": "M04 Unsupervised Learning"
          }
        ],
        "project": "Train and compare baseline models.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E02",
        "courseName": "Applied Machine Learning",
        "modules": [
          "M01 Evaluation & Model Selection",
          "M02 Reinforcement Learning Basics",
          "M03 Responsible AI",
          "M04 Mini Project"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Evaluation & Model Selection",
            "raw": "M01 Evaluation & Model Selection"
          },
          {
            "code": "M02",
            "title": "Reinforcement Learning Basics",
            "raw": "M02 Reinforcement Learning Basics"
          },
          {
            "code": "M03",
            "title": "Responsible AI",
            "raw": "M03 Responsible AI"
          },
          {
            "code": "M04",
            "title": "Mini Project",
            "raw": "M04 Mini Project"
          }
        ],
        "project": "Evaluated ML model with responsible AI report.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 7,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S12",
        "courseName": "Predictive Analytics & Anomaly Detection",
        "modules": [
          "M01 Time-series preparation and baselines",
          "M02 Unsupervised anomaly detection",
          "M03 Forecasting and evaluation",
          "M04 Alert integration"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Time-series preparation and baselines",
            "raw": "M01 Time-series preparation and baselines"
          },
          {
            "code": "M02",
            "title": "Unsupervised anomaly detection",
            "raw": "M02 Unsupervised anomaly detection"
          },
          {
            "code": "M03",
            "title": "Forecasting and evaluation",
            "raw": "M03 Forecasting and evaluation"
          },
          {
            "code": "M04",
            "title": "Alert integration",
            "raw": "M04 Alert integration"
          }
        ],
        "project": "Time-series anomaly detector with evaluation.",
        "origin": "New proposal",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P02",
    "name": "Computer Vision Engineering",
    "trackId": "T01",
    "trackName": "Artificial Intelligence & Machine Learning",
    "capstone": "PPE or object detection video system",
    "courseCount": 12,
    "estimatedWeeks": 35,
    "duration": "About 35 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 7,
      "Enrichment": 4,
      "Specialisation": 1
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F02",
        "courseName": "Applied Python & Data Processing",
        "modules": [
          "M01 Data Processing"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Data Processing",
            "raw": "M01 Data Processing"
          }
        ],
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original",
        "estimatedWeeks": 1,
        "duration": "About 1 week, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F05",
        "courseName": "Mathematics for AI & Engineering",
        "modules": [
          "M01 Vectors, matrices and transforms",
          "M02 Probability and descriptive statistics",
          "M03 Optimisation and error metrics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Vectors, matrices and transforms",
            "raw": "M01 Vectors, matrices and transforms"
          },
          {
            "code": "M02",
            "title": "Probability and descriptive statistics",
            "raw": "M02 Probability and descriptive statistics"
          },
          {
            "code": "M03",
            "title": "Optimisation and error metrics",
            "raw": "M03 Optimisation and error metrics"
          }
        ],
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F07",
        "courseName": "Machine Learning Fundamentals",
        "modules": [
          "M01 AI & ML Introduction",
          "M02 Data Preparation",
          "M03 Supervised Learning",
          "M04 Unsupervised Learning"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "AI & ML Introduction",
            "raw": "M01 AI & ML Introduction"
          },
          {
            "code": "M02",
            "title": "Data Preparation",
            "raw": "M02 Data Preparation"
          },
          {
            "code": "M03",
            "title": "Supervised Learning",
            "raw": "M03 Supervised Learning"
          },
          {
            "code": "M04",
            "title": "Unsupervised Learning",
            "raw": "M04 Unsupervised Learning"
          }
        ],
        "project": "Train and compare baseline models.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F04",
        "courseName": "Networking & Communication Fundamentals",
        "modules": [
          "M01 IP addressing and network layers",
          "M02 TCP/UDP and DNS",
          "M03 HTTP, TLS and network diagnostics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "IP addressing and network layers",
            "raw": "M01 IP addressing and network layers"
          },
          {
            "code": "M02",
            "title": "TCP/UDP and DNS",
            "raw": "M02 TCP/UDP and DNS"
          },
          {
            "code": "M03",
            "title": "HTTP, TLS and network diagnostics",
            "raw": "M03 HTTP, TLS and network diagnostics"
          }
        ],
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F03",
        "courseName": "Linux & Computing Fundamentals",
        "modules": [
          "M01 Linux shell and filesystem",
          "M02 Processes, permissions and services",
          "M03 System resources and troubleshooting"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Linux shell and filesystem",
            "raw": "M01 Linux shell and filesystem"
          },
          {
            "code": "M02",
            "title": "Processes, permissions and services",
            "raw": "M02 Processes, permissions and services"
          },
          {
            "code": "M03",
            "title": "System resources and troubleshooting",
            "raw": "M03 System resources and troubleshooting"
          }
        ],
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 7,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 8,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E03",
        "courseName": "Deep Learning Fundamentals",
        "modules": [
          "M01 Neural Networks & PyTorch",
          "M02 Frameworks & Model Export",
          "M03 Generative Models"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Neural Networks & PyTorch",
            "raw": "M01 Neural Networks & PyTorch"
          },
          {
            "code": "M02",
            "title": "Frameworks & Model Export",
            "raw": "M02 Frameworks & Model Export"
          },
          {
            "code": "M03",
            "title": "Generative Models",
            "raw": "M03 Generative Models"
          }
        ],
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 9,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E04",
        "courseName": "Computer Vision",
        "modules": [
          "M01 Computer Vision"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Computer Vision",
            "raw": "M01 Computer Vision"
          }
        ],
        "project": "Train and evaluate a PPE detector.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 10,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E10",
        "courseName": "IP Camera & Video Systems Integration",
        "modules": [
          "M01 ONVIF & Python Setup",
          "M02 Understanding ONVIF",
          "M03 Discovery & Management",
          "M04 Media & Streaming"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "ONVIF & Python Setup",
            "raw": "M01 ONVIF & Python Setup"
          },
          {
            "code": "M02",
            "title": "Understanding ONVIF",
            "raw": "M02 Understanding ONVIF"
          },
          {
            "code": "M03",
            "title": "Discovery & Management",
            "raw": "M03 Discovery & Management"
          },
          {
            "code": "M04",
            "title": "Media & Streaming",
            "raw": "M04 Media & Streaming"
          }
        ],
        "project": "Camera discovery and live-stream viewer.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 11,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E06",
        "courseName": "Containerisation & Application Deployment",
        "modules": [
          "M01 Images and containers",
          "M02 Networking, volumes and Compose",
          "M03 Registries, deployment and logs"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Images and containers",
            "raw": "M01 Images and containers"
          },
          {
            "code": "M02",
            "title": "Networking, volumes and Compose",
            "raw": "M02 Networking, volumes and Compose"
          },
          {
            "code": "M03",
            "title": "Registries, deployment and logs",
            "raw": "M03 Registries, deployment and logs"
          }
        ],
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 12,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S13",
        "courseName": "Production Computer Vision Systems",
        "modules": [
          "M01 Video ingest and preprocessing",
          "M02 Detection, tracking and event logic",
          "M03 Performance and reliability testing"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Video ingest and preprocessing",
            "raw": "M01 Video ingest and preprocessing"
          },
          {
            "code": "M02",
            "title": "Detection, tracking and event logic",
            "raw": "M02 Detection, tracking and event logic"
          },
          {
            "code": "M03",
            "title": "Performance and reliability testing",
            "raw": "M03 Performance and reliability testing"
          }
        ],
        "project": "Real-time video analytics pipeline with latency and accuracy report.",
        "origin": "New proposal",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P03",
    "name": "Generative AI & Intelligent Agents",
    "trackId": "T01",
    "trackName": "Artificial Intelligence & Machine Learning",
    "capstone": "Document-grounded tool-enabled assistant",
    "courseCount": 12,
    "estimatedWeeks": 35,
    "duration": "About 35 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 7,
      "Enrichment": 4,
      "Specialisation": 1
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F02",
        "courseName": "Applied Python & Data Processing",
        "modules": [
          "M01 Data Processing"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Data Processing",
            "raw": "M01 Data Processing"
          }
        ],
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original",
        "estimatedWeeks": 1,
        "duration": "About 1 week, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F05",
        "courseName": "Mathematics for AI & Engineering",
        "modules": [
          "M01 Vectors, matrices and transforms",
          "M02 Probability and descriptive statistics",
          "M03 Optimisation and error metrics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Vectors, matrices and transforms",
            "raw": "M01 Vectors, matrices and transforms"
          },
          {
            "code": "M02",
            "title": "Probability and descriptive statistics",
            "raw": "M02 Probability and descriptive statistics"
          },
          {
            "code": "M03",
            "title": "Optimisation and error metrics",
            "raw": "M03 Optimisation and error metrics"
          }
        ],
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F07",
        "courseName": "Machine Learning Fundamentals",
        "modules": [
          "M01 AI & ML Introduction",
          "M02 Data Preparation",
          "M03 Supervised Learning",
          "M04 Unsupervised Learning"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "AI & ML Introduction",
            "raw": "M01 AI & ML Introduction"
          },
          {
            "code": "M02",
            "title": "Data Preparation",
            "raw": "M02 Data Preparation"
          },
          {
            "code": "M03",
            "title": "Supervised Learning",
            "raw": "M03 Supervised Learning"
          },
          {
            "code": "M04",
            "title": "Unsupervised Learning",
            "raw": "M04 Unsupervised Learning"
          }
        ],
        "project": "Train and compare baseline models.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F04",
        "courseName": "Networking & Communication Fundamentals",
        "modules": [
          "M01 IP addressing and network layers",
          "M02 TCP/UDP and DNS",
          "M03 HTTP, TLS and network diagnostics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "IP addressing and network layers",
            "raw": "M01 IP addressing and network layers"
          },
          {
            "code": "M02",
            "title": "TCP/UDP and DNS",
            "raw": "M02 TCP/UDP and DNS"
          },
          {
            "code": "M03",
            "title": "HTTP, TLS and network diagnostics",
            "raw": "M03 HTTP, TLS and network diagnostics"
          }
        ],
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 7,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F03",
        "courseName": "Linux & Computing Fundamentals",
        "modules": [
          "M01 Linux shell and filesystem",
          "M02 Processes, permissions and services",
          "M03 System resources and troubleshooting"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Linux shell and filesystem",
            "raw": "M01 Linux shell and filesystem"
          },
          {
            "code": "M02",
            "title": "Processes, permissions and services",
            "raw": "M02 Processes, permissions and services"
          },
          {
            "code": "M03",
            "title": "System resources and troubleshooting",
            "raw": "M03 System resources and troubleshooting"
          }
        ],
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 8,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E03",
        "courseName": "Deep Learning Fundamentals",
        "modules": [
          "M01 Neural Networks & PyTorch",
          "M02 Frameworks & Model Export",
          "M03 Generative Models"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Neural Networks & PyTorch",
            "raw": "M01 Neural Networks & PyTorch"
          },
          {
            "code": "M02",
            "title": "Frameworks & Model Export",
            "raw": "M02 Frameworks & Model Export"
          },
          {
            "code": "M03",
            "title": "Generative Models",
            "raw": "M03 Generative Models"
          }
        ],
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 9,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E05",
        "courseName": "NLP & Generative AI",
        "modules": [
          "M01 NLP & Transformers",
          "M02 LLM API Integration",
          "M03 RAG & AI Agents"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "NLP & Transformers",
            "raw": "M01 NLP & Transformers"
          },
          {
            "code": "M02",
            "title": "LLM API Integration",
            "raw": "M02 LLM API Integration"
          },
          {
            "code": "M03",
            "title": "RAG & AI Agents",
            "raw": "M03 RAG & AI Agents"
          }
        ],
        "project": "Build a document assistant with retrieval and evaluation.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 10,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E01",
        "courseName": "Backend Development & IoT Communication",
        "modules": [
          "M01 Web Applications",
          "M02 IoT Messaging with MQTT"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Web Applications",
            "raw": "M01 Web Applications"
          },
          {
            "code": "M02",
            "title": "IoT Messaging with MQTT",
            "raw": "M02 IoT Messaging with MQTT"
          }
        ],
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 11,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E06",
        "courseName": "Containerisation & Application Deployment",
        "modules": [
          "M01 Images and containers",
          "M02 Networking, volumes and Compose",
          "M03 Registries, deployment and logs"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Images and containers",
            "raw": "M01 Images and containers"
          },
          {
            "code": "M02",
            "title": "Networking, volumes and Compose",
            "raw": "M02 Networking, volumes and Compose"
          },
          {
            "code": "M03",
            "title": "Registries, deployment and logs",
            "raw": "M03 Registries, deployment and logs"
          }
        ],
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 12,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S10",
        "courseName": "AI Tool Integration with MCP",
        "modules": [
          "M01 Introduction & Setup",
          "M02 Server Fundamentals",
          "M03 Resources, Prompts & Clients",
          "M04 Transports & Authorisation",
          "M05 External APIs",
          "M06 Final Project & Deployment"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Introduction & Setup",
            "raw": "M01 Introduction & Setup"
          },
          {
            "code": "M02",
            "title": "Server Fundamentals",
            "raw": "M02 Server Fundamentals"
          },
          {
            "code": "M03",
            "title": "Resources, Prompts & Clients",
            "raw": "M03 Resources, Prompts & Clients"
          },
          {
            "code": "M04",
            "title": "Transports & Authorisation",
            "raw": "M04 Transports & Authorisation"
          },
          {
            "code": "M05",
            "title": "External APIs",
            "raw": "M05 External APIs"
          },
          {
            "code": "M06",
            "title": "Final Project & Deployment",
            "raw": "M06 Final Project & Deployment"
          }
        ],
        "project": "Secure MCP tool server and client integration.",
        "origin": "Restructured original",
        "estimatedWeeks": 5,
        "duration": "About 5 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P04",
    "name": "Intel Edge AI",
    "trackId": "T02",
    "trackName": "Edge AI & High-Performance Computing",
    "capstone": "Optimised Intel inference pipeline",
    "courseCount": 13,
    "estimatedWeeks": 40,
    "duration": "About 40 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 8,
      "Enrichment": 2,
      "Specialisation": 3
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F03",
        "courseName": "Linux & Computing Fundamentals",
        "modules": [
          "M01 Linux shell and filesystem",
          "M02 Processes, permissions and services",
          "M03 System resources and troubleshooting"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Linux shell and filesystem",
            "raw": "M01 Linux shell and filesystem"
          },
          {
            "code": "M02",
            "title": "Processes, permissions and services",
            "raw": "M02 Processes, permissions and services"
          },
          {
            "code": "M03",
            "title": "System resources and troubleshooting",
            "raw": "M03 System resources and troubleshooting"
          }
        ],
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F04",
        "courseName": "Networking & Communication Fundamentals",
        "modules": [
          "M01 IP addressing and network layers",
          "M02 TCP/UDP and DNS",
          "M03 HTTP, TLS and network diagnostics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "IP addressing and network layers",
            "raw": "M01 IP addressing and network layers"
          },
          {
            "code": "M02",
            "title": "TCP/UDP and DNS",
            "raw": "M02 TCP/UDP and DNS"
          },
          {
            "code": "M03",
            "title": "HTTP, TLS and network diagnostics",
            "raw": "M03 HTTP, TLS and network diagnostics"
          }
        ],
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F09",
        "courseName": "Edge Computing Fundamentals",
        "modules": [
          "M01 Foundations & Edge AI",
          "M02 Edge Computing & Hardware"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Foundations & Edge AI",
            "raw": "M01 Foundations & Edge AI"
          },
          {
            "code": "M02",
            "title": "Edge Computing & Hardware",
            "raw": "M02 Edge Computing & Hardware"
          }
        ],
        "project": "Compare compute platforms for a given workload.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F02",
        "courseName": "Applied Python & Data Processing",
        "modules": [
          "M01 Data Processing"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Data Processing",
            "raw": "M01 Data Processing"
          }
        ],
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original",
        "estimatedWeeks": 1,
        "duration": "About 1 week, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F05",
        "courseName": "Mathematics for AI & Engineering",
        "modules": [
          "M01 Vectors, matrices and transforms",
          "M02 Probability and descriptive statistics",
          "M03 Optimisation and error metrics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Vectors, matrices and transforms",
            "raw": "M01 Vectors, matrices and transforms"
          },
          {
            "code": "M02",
            "title": "Probability and descriptive statistics",
            "raw": "M02 Probability and descriptive statistics"
          },
          {
            "code": "M03",
            "title": "Optimisation and error metrics",
            "raw": "M03 Optimisation and error metrics"
          }
        ],
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 7,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F07",
        "courseName": "Machine Learning Fundamentals",
        "modules": [
          "M01 AI & ML Introduction",
          "M02 Data Preparation",
          "M03 Supervised Learning",
          "M04 Unsupervised Learning"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "AI & ML Introduction",
            "raw": "M01 AI & ML Introduction"
          },
          {
            "code": "M02",
            "title": "Data Preparation",
            "raw": "M02 Data Preparation"
          },
          {
            "code": "M03",
            "title": "Supervised Learning",
            "raw": "M03 Supervised Learning"
          },
          {
            "code": "M04",
            "title": "Unsupervised Learning",
            "raw": "M04 Unsupervised Learning"
          }
        ],
        "project": "Train and compare baseline models.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 8,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 9,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E03",
        "courseName": "Deep Learning Fundamentals",
        "modules": [
          "M01 Neural Networks & PyTorch",
          "M02 Frameworks & Model Export",
          "M03 Generative Models"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Neural Networks & PyTorch",
            "raw": "M01 Neural Networks & PyTorch"
          },
          {
            "code": "M02",
            "title": "Frameworks & Model Export",
            "raw": "M02 Frameworks & Model Export"
          },
          {
            "code": "M03",
            "title": "Generative Models",
            "raw": "M03 Generative Models"
          }
        ],
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 10,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E06",
        "courseName": "Containerisation & Application Deployment",
        "modules": [
          "M01 Images and containers",
          "M02 Networking, volumes and Compose",
          "M03 Registries, deployment and logs"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Images and containers",
            "raw": "M01 Images and containers"
          },
          {
            "code": "M02",
            "title": "Networking, volumes and Compose",
            "raw": "M02 Networking, volumes and Compose"
          },
          {
            "code": "M03",
            "title": "Registries, deployment and logs",
            "raw": "M03 Registries, deployment and logs"
          }
        ],
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 11,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S01",
        "courseName": "Edge AI Engineering",
        "modules": [
          "M01 Hardware & Optimisation",
          "M02 Edge AI Deployment",
          "M03 Data Management",
          "M04 Security & Privacy",
          "M05 Applications & Capstone",
          "M06 Edge AI & Computer Vision",
          "M07 Industrial Edge AI Integration"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Hardware & Optimisation",
            "raw": "M01 Hardware & Optimisation"
          },
          {
            "code": "M02",
            "title": "Edge AI Deployment",
            "raw": "M02 Edge AI Deployment"
          },
          {
            "code": "M03",
            "title": "Data Management",
            "raw": "M03 Data Management"
          },
          {
            "code": "M04",
            "title": "Security & Privacy",
            "raw": "M04 Security & Privacy"
          },
          {
            "code": "M05",
            "title": "Applications & Capstone",
            "raw": "M05 Applications & Capstone"
          },
          {
            "code": "M06",
            "title": "Edge AI & Computer Vision",
            "raw": "M06 Edge AI & Computer Vision"
          },
          {
            "code": "M07",
            "title": "Industrial Edge AI Integration",
            "raw": "M07 Industrial Edge AI Integration"
          }
        ],
        "project": "Deploy and benchmark an edge AI pipeline.",
        "origin": "Restructured original",
        "estimatedWeeks": 6,
        "duration": "About 6 weeks, 1–2 hours a day"
      },
      {
        "seq": 12,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S02",
        "courseName": "AI Inference with OpenVINO",
        "modules": [
          "M01 Introduction & Model Basics",
          "M02 Model Conversion (OVC) & Runtime"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Introduction & Model Basics",
            "raw": "M01 Introduction & Model Basics"
          },
          {
            "code": "M02",
            "title": "Model Conversion (OVC) & Runtime",
            "raw": "M02 Model Conversion (OVC) & Runtime"
          }
        ],
        "project": "Convert and execute a model with OpenVINO.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 13,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S03",
        "courseName": "Advanced Inference Optimisation with OpenVINO",
        "modules": [
          "M01 Dynamic Shapes & Runtime Comparison",
          "M02 Precision Optimisation",
          "M03 Inference Optimisation",
          "M04 End-to-End Pipeline & GenAI"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Dynamic Shapes & Runtime Comparison",
            "raw": "M01 Dynamic Shapes & Runtime Comparison"
          },
          {
            "code": "M02",
            "title": "Precision Optimisation",
            "raw": "M02 Precision Optimisation"
          },
          {
            "code": "M03",
            "title": "Inference Optimisation",
            "raw": "M03 Inference Optimisation"
          },
          {
            "code": "M04",
            "title": "End-to-End Pipeline & GenAI",
            "raw": "M04 End-to-End Pipeline & GenAI"
          }
        ],
        "project": "Quantisation and throughput benchmark report.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P05",
    "name": "Qualcomm On-Device AI",
    "trackId": "T02",
    "trackName": "Edge AI & High-Performance Computing",
    "capstone": "On-device vision application",
    "courseCount": 12,
    "estimatedWeeks": 38,
    "duration": "About 38 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 8,
      "Enrichment": 2,
      "Specialisation": 2
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F03",
        "courseName": "Linux & Computing Fundamentals",
        "modules": [
          "M01 Linux shell and filesystem",
          "M02 Processes, permissions and services",
          "M03 System resources and troubleshooting"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Linux shell and filesystem",
            "raw": "M01 Linux shell and filesystem"
          },
          {
            "code": "M02",
            "title": "Processes, permissions and services",
            "raw": "M02 Processes, permissions and services"
          },
          {
            "code": "M03",
            "title": "System resources and troubleshooting",
            "raw": "M03 System resources and troubleshooting"
          }
        ],
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F04",
        "courseName": "Networking & Communication Fundamentals",
        "modules": [
          "M01 IP addressing and network layers",
          "M02 TCP/UDP and DNS",
          "M03 HTTP, TLS and network diagnostics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "IP addressing and network layers",
            "raw": "M01 IP addressing and network layers"
          },
          {
            "code": "M02",
            "title": "TCP/UDP and DNS",
            "raw": "M02 TCP/UDP and DNS"
          },
          {
            "code": "M03",
            "title": "HTTP, TLS and network diagnostics",
            "raw": "M03 HTTP, TLS and network diagnostics"
          }
        ],
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F09",
        "courseName": "Edge Computing Fundamentals",
        "modules": [
          "M01 Foundations & Edge AI",
          "M02 Edge Computing & Hardware"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Foundations & Edge AI",
            "raw": "M01 Foundations & Edge AI"
          },
          {
            "code": "M02",
            "title": "Edge Computing & Hardware",
            "raw": "M02 Edge Computing & Hardware"
          }
        ],
        "project": "Compare compute platforms for a given workload.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F02",
        "courseName": "Applied Python & Data Processing",
        "modules": [
          "M01 Data Processing"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Data Processing",
            "raw": "M01 Data Processing"
          }
        ],
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original",
        "estimatedWeeks": 1,
        "duration": "About 1 week, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F05",
        "courseName": "Mathematics for AI & Engineering",
        "modules": [
          "M01 Vectors, matrices and transforms",
          "M02 Probability and descriptive statistics",
          "M03 Optimisation and error metrics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Vectors, matrices and transforms",
            "raw": "M01 Vectors, matrices and transforms"
          },
          {
            "code": "M02",
            "title": "Probability and descriptive statistics",
            "raw": "M02 Probability and descriptive statistics"
          },
          {
            "code": "M03",
            "title": "Optimisation and error metrics",
            "raw": "M03 Optimisation and error metrics"
          }
        ],
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 7,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F07",
        "courseName": "Machine Learning Fundamentals",
        "modules": [
          "M01 AI & ML Introduction",
          "M02 Data Preparation",
          "M03 Supervised Learning",
          "M04 Unsupervised Learning"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "AI & ML Introduction",
            "raw": "M01 AI & ML Introduction"
          },
          {
            "code": "M02",
            "title": "Data Preparation",
            "raw": "M02 Data Preparation"
          },
          {
            "code": "M03",
            "title": "Supervised Learning",
            "raw": "M03 Supervised Learning"
          },
          {
            "code": "M04",
            "title": "Unsupervised Learning",
            "raw": "M04 Unsupervised Learning"
          }
        ],
        "project": "Train and compare baseline models.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 8,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 9,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E03",
        "courseName": "Deep Learning Fundamentals",
        "modules": [
          "M01 Neural Networks & PyTorch",
          "M02 Frameworks & Model Export",
          "M03 Generative Models"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Neural Networks & PyTorch",
            "raw": "M01 Neural Networks & PyTorch"
          },
          {
            "code": "M02",
            "title": "Frameworks & Model Export",
            "raw": "M02 Frameworks & Model Export"
          },
          {
            "code": "M03",
            "title": "Generative Models",
            "raw": "M03 Generative Models"
          }
        ],
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 10,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E06",
        "courseName": "Containerisation & Application Deployment",
        "modules": [
          "M01 Images and containers",
          "M02 Networking, volumes and Compose",
          "M03 Registries, deployment and logs"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Images and containers",
            "raw": "M01 Images and containers"
          },
          {
            "code": "M02",
            "title": "Networking, volumes and Compose",
            "raw": "M02 Networking, volumes and Compose"
          },
          {
            "code": "M03",
            "title": "Registries, deployment and logs",
            "raw": "M03 Registries, deployment and logs"
          }
        ],
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 11,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S01",
        "courseName": "Edge AI Engineering",
        "modules": [
          "M01 Hardware & Optimisation",
          "M02 Edge AI Deployment",
          "M03 Data Management",
          "M04 Security & Privacy",
          "M05 Applications & Capstone",
          "M06 Edge AI & Computer Vision",
          "M07 Industrial Edge AI Integration"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Hardware & Optimisation",
            "raw": "M01 Hardware & Optimisation"
          },
          {
            "code": "M02",
            "title": "Edge AI Deployment",
            "raw": "M02 Edge AI Deployment"
          },
          {
            "code": "M03",
            "title": "Data Management",
            "raw": "M03 Data Management"
          },
          {
            "code": "M04",
            "title": "Security & Privacy",
            "raw": "M04 Security & Privacy"
          },
          {
            "code": "M05",
            "title": "Applications & Capstone",
            "raw": "M05 Applications & Capstone"
          },
          {
            "code": "M06",
            "title": "Edge AI & Computer Vision",
            "raw": "M06 Edge AI & Computer Vision"
          },
          {
            "code": "M07",
            "title": "Industrial Edge AI Integration",
            "raw": "M07 Industrial Edge AI Integration"
          }
        ],
        "project": "Deploy and benchmark an edge AI pipeline.",
        "origin": "Restructured original",
        "estimatedWeeks": 6,
        "duration": "About 6 weeks, 1–2 hours a day"
      },
      {
        "seq": 12,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S04",
        "courseName": "On-Device AI with Qualcomm AI Runtime",
        "modules": [
          "M01 Qualcomm AI Stack & Setup",
          "M02 Model Conversion",
          "M03 Quantisation & Precision",
          "M04 On-Device Execution",
          "M05 Profiling & Optimisation",
          "M06 Use Cases & Capstone"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Qualcomm AI Stack & Setup",
            "raw": "M01 Qualcomm AI Stack & Setup"
          },
          {
            "code": "M02",
            "title": "Model Conversion",
            "raw": "M02 Model Conversion"
          },
          {
            "code": "M03",
            "title": "Quantisation & Precision",
            "raw": "M03 Quantisation & Precision"
          },
          {
            "code": "M04",
            "title": "On-Device Execution",
            "raw": "M04 On-Device Execution"
          },
          {
            "code": "M05",
            "title": "Profiling & Optimisation",
            "raw": "M05 Profiling & Optimisation"
          },
          {
            "code": "M06",
            "title": "Use Cases & Capstone",
            "raw": "M06 Use Cases & Capstone"
          }
        ],
        "project": "Profile an on-device AI model across supported targets.",
        "origin": "Restructured original",
        "estimatedWeeks": 5,
        "duration": "About 5 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P06",
    "name": "High-Performance AI Systems",
    "trackId": "T02",
    "trackName": "Edge AI & High-Performance Computing",
    "capstone": "Local inference service and benchmark",
    "courseCount": 12,
    "estimatedWeeks": 34,
    "duration": "About 34 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 7,
      "Enrichment": 3,
      "Specialisation": 2
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F02",
        "courseName": "Applied Python & Data Processing",
        "modules": [
          "M01 Data Processing"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Data Processing",
            "raw": "M01 Data Processing"
          }
        ],
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original",
        "estimatedWeeks": 1,
        "duration": "About 1 week, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F05",
        "courseName": "Mathematics for AI & Engineering",
        "modules": [
          "M01 Vectors, matrices and transforms",
          "M02 Probability and descriptive statistics",
          "M03 Optimisation and error metrics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Vectors, matrices and transforms",
            "raw": "M01 Vectors, matrices and transforms"
          },
          {
            "code": "M02",
            "title": "Probability and descriptive statistics",
            "raw": "M02 Probability and descriptive statistics"
          },
          {
            "code": "M03",
            "title": "Optimisation and error metrics",
            "raw": "M03 Optimisation and error metrics"
          }
        ],
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F07",
        "courseName": "Machine Learning Fundamentals",
        "modules": [
          "M01 AI & ML Introduction",
          "M02 Data Preparation",
          "M03 Supervised Learning",
          "M04 Unsupervised Learning"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "AI & ML Introduction",
            "raw": "M01 AI & ML Introduction"
          },
          {
            "code": "M02",
            "title": "Data Preparation",
            "raw": "M02 Data Preparation"
          },
          {
            "code": "M03",
            "title": "Supervised Learning",
            "raw": "M03 Supervised Learning"
          },
          {
            "code": "M04",
            "title": "Unsupervised Learning",
            "raw": "M04 Unsupervised Learning"
          }
        ],
        "project": "Train and compare baseline models.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F04",
        "courseName": "Networking & Communication Fundamentals",
        "modules": [
          "M01 IP addressing and network layers",
          "M02 TCP/UDP and DNS",
          "M03 HTTP, TLS and network diagnostics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "IP addressing and network layers",
            "raw": "M01 IP addressing and network layers"
          },
          {
            "code": "M02",
            "title": "TCP/UDP and DNS",
            "raw": "M02 TCP/UDP and DNS"
          },
          {
            "code": "M03",
            "title": "HTTP, TLS and network diagnostics",
            "raw": "M03 HTTP, TLS and network diagnostics"
          }
        ],
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 7,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F03",
        "courseName": "Linux & Computing Fundamentals",
        "modules": [
          "M01 Linux shell and filesystem",
          "M02 Processes, permissions and services",
          "M03 System resources and troubleshooting"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Linux shell and filesystem",
            "raw": "M01 Linux shell and filesystem"
          },
          {
            "code": "M02",
            "title": "Processes, permissions and services",
            "raw": "M02 Processes, permissions and services"
          },
          {
            "code": "M03",
            "title": "System resources and troubleshooting",
            "raw": "M03 System resources and troubleshooting"
          }
        ],
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 8,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E03",
        "courseName": "Deep Learning Fundamentals",
        "modules": [
          "M01 Neural Networks & PyTorch",
          "M02 Frameworks & Model Export",
          "M03 Generative Models"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Neural Networks & PyTorch",
            "raw": "M01 Neural Networks & PyTorch"
          },
          {
            "code": "M02",
            "title": "Frameworks & Model Export",
            "raw": "M02 Frameworks & Model Export"
          },
          {
            "code": "M03",
            "title": "Generative Models",
            "raw": "M03 Generative Models"
          }
        ],
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 9,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E01",
        "courseName": "Backend Development & IoT Communication",
        "modules": [
          "M01 Web Applications",
          "M02 IoT Messaging with MQTT"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Web Applications",
            "raw": "M01 Web Applications"
          },
          {
            "code": "M02",
            "title": "IoT Messaging with MQTT",
            "raw": "M02 IoT Messaging with MQTT"
          }
        ],
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 10,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E06",
        "courseName": "Containerisation & Application Deployment",
        "modules": [
          "M01 Images and containers",
          "M02 Networking, volumes and Compose",
          "M03 Registries, deployment and logs"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Images and containers",
            "raw": "M01 Images and containers"
          },
          {
            "code": "M02",
            "title": "Networking, volumes and Compose",
            "raw": "M02 Networking, volumes and Compose"
          },
          {
            "code": "M03",
            "title": "Registries, deployment and logs",
            "raw": "M03 Registries, deployment and logs"
          }
        ],
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 11,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S05",
        "courseName": "High-Performance AI with MAX",
        "modules": [
          "M01 Modular & MAX Fundamentals",
          "M02 Serving Models with MAX",
          "M03 Major Project"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Modular & MAX Fundamentals",
            "raw": "M01 Modular & MAX Fundamentals"
          },
          {
            "code": "M02",
            "title": "Serving Models with MAX",
            "raw": "M02 Serving Models with MAX"
          },
          {
            "code": "M03",
            "title": "Major Project",
            "raw": "M03 Major Project"
          }
        ],
        "project": "Serve a model through an API; validate target support.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 12,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S06",
        "courseName": "Mojo Programming & Performance Engineering",
        "modules": [
          "M01 Mojo 1.0 Fundamentals",
          "M02 Performance & Portability"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Mojo 1.0 Fundamentals",
            "raw": "M01 Mojo 1.0 Fundamentals"
          },
          {
            "code": "M02",
            "title": "Performance & Portability",
            "raw": "M02 Performance & Portability"
          }
        ],
        "project": "Benchmark Mojo against a Python baseline.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P07",
    "name": "Edge Deployment & Orchestration",
    "trackId": "T02",
    "trackName": "Edge AI & High-Performance Computing",
    "capstone": "Remote edge node fleet demo",
    "courseCount": 8,
    "estimatedWeeks": 23,
    "duration": "About 23 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 5,
      "Enrichment": 2,
      "Specialisation": 1
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F03",
        "courseName": "Linux & Computing Fundamentals",
        "modules": [
          "M01 Linux shell and filesystem",
          "M02 Processes, permissions and services",
          "M03 System resources and troubleshooting"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Linux shell and filesystem",
            "raw": "M01 Linux shell and filesystem"
          },
          {
            "code": "M02",
            "title": "Processes, permissions and services",
            "raw": "M02 Processes, permissions and services"
          },
          {
            "code": "M03",
            "title": "System resources and troubleshooting",
            "raw": "M03 System resources and troubleshooting"
          }
        ],
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F04",
        "courseName": "Networking & Communication Fundamentals",
        "modules": [
          "M01 IP addressing and network layers",
          "M02 TCP/UDP and DNS",
          "M03 HTTP, TLS and network diagnostics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "IP addressing and network layers",
            "raw": "M01 IP addressing and network layers"
          },
          {
            "code": "M02",
            "title": "TCP/UDP and DNS",
            "raw": "M02 TCP/UDP and DNS"
          },
          {
            "code": "M03",
            "title": "HTTP, TLS and network diagnostics",
            "raw": "M03 HTTP, TLS and network diagnostics"
          }
        ],
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F09",
        "courseName": "Edge Computing Fundamentals",
        "modules": [
          "M01 Foundations & Edge AI",
          "M02 Edge Computing & Hardware"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Foundations & Edge AI",
            "raw": "M01 Foundations & Edge AI"
          },
          {
            "code": "M02",
            "title": "Edge Computing & Hardware",
            "raw": "M02 Edge Computing & Hardware"
          }
        ],
        "project": "Compare compute platforms for a given workload.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E06",
        "courseName": "Containerisation & Application Deployment",
        "modules": [
          "M01 Images and containers",
          "M02 Networking, volumes and Compose",
          "M03 Registries, deployment and logs"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Images and containers",
            "raw": "M01 Images and containers"
          },
          {
            "code": "M02",
            "title": "Networking, volumes and Compose",
            "raw": "M02 Networking, volumes and Compose"
          },
          {
            "code": "M03",
            "title": "Registries, deployment and logs",
            "raw": "M03 Registries, deployment and logs"
          }
        ],
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 7,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E01",
        "courseName": "Backend Development & IoT Communication",
        "modules": [
          "M01 Web Applications",
          "M02 IoT Messaging with MQTT"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Web Applications",
            "raw": "M01 Web Applications"
          },
          {
            "code": "M02",
            "title": "IoT Messaging with MQTT",
            "raw": "M02 IoT Messaging with MQTT"
          }
        ],
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 8,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S07",
        "courseName": "Edge Deployment & Orchestration with ZEDEDA",
        "modules": [
          "M01 Edge Nodes & Containers Recap",
          "M02 Python Services & Compose",
          "M03 ZEDEDA Platform & Onboarding",
          "M04 Remote Deployment with ZEDEDA",
          "M05 AI Model at the Edge",
          "M06 End-to-End Mini Project"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Edge Nodes & Containers Recap",
            "raw": "M01 Edge Nodes & Containers Recap"
          },
          {
            "code": "M02",
            "title": "Python Services & Compose",
            "raw": "M02 Python Services & Compose"
          },
          {
            "code": "M03",
            "title": "ZEDEDA Platform & Onboarding",
            "raw": "M03 ZEDEDA Platform & Onboarding"
          },
          {
            "code": "M04",
            "title": "Remote Deployment with ZEDEDA",
            "raw": "M04 Remote Deployment with ZEDEDA"
          },
          {
            "code": "M05",
            "title": "AI Model at the Edge",
            "raw": "M05 AI Model at the Edge"
          },
          {
            "code": "M06",
            "title": "End-to-End Mini Project",
            "raw": "M06 End-to-End Mini Project"
          }
        ],
        "project": "Remote deployment and update demonstration; sandbox needed.",
        "origin": "Restructured original",
        "estimatedWeeks": 5,
        "duration": "About 5 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P08",
    "name": "Embedded Systems Engineering",
    "trackId": "T03",
    "trackName": "Industrial IoT & Embedded Systems",
    "capstone": "Connected automation controller",
    "courseCount": 4,
    "estimatedWeeks": 13,
    "duration": "About 13 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 2,
      "Enrichment": 1,
      "Specialisation": 1
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F06",
        "courseName": "Embedded Systems Fundamentals",
        "modules": [
          "M01 Arduino, Electronics & Timing",
          "M02 Sensors & Automation",
          "M03 Communication Buses"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Arduino, Electronics & Timing",
            "raw": "M01 Arduino, Electronics & Timing"
          },
          {
            "code": "M02",
            "title": "Sensors & Automation",
            "raw": "M02 Sensors & Automation"
          },
          {
            "code": "M03",
            "title": "Communication Buses",
            "raw": "M03 Communication Buses"
          }
        ],
        "project": "Sensor interface on a microcontroller; include low-voltage lab safety.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F04",
        "courseName": "Networking & Communication Fundamentals",
        "modules": [
          "M01 IP addressing and network layers",
          "M02 TCP/UDP and DNS",
          "M03 HTTP, TLS and network diagnostics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "IP addressing and network layers",
            "raw": "M01 IP addressing and network layers"
          },
          {
            "code": "M02",
            "title": "TCP/UDP and DNS",
            "raw": "M02 TCP/UDP and DNS"
          },
          {
            "code": "M03",
            "title": "HTTP, TLS and network diagnostics",
            "raw": "M03 HTTP, TLS and network diagnostics"
          }
        ],
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E07",
        "courseName": "Applied Embedded Systems & Automation",
        "modules": [
          "M01 Robotics",
          "M02 IoT & Smart Systems",
          "M03 Final Project"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Robotics",
            "raw": "M01 Robotics"
          },
          {
            "code": "M02",
            "title": "IoT & Smart Systems",
            "raw": "M02 IoT & Smart Systems"
          },
          {
            "code": "M03",
            "title": "Final Project",
            "raw": "M03 Final Project"
          }
        ],
        "project": "Build a connected low-voltage automation prototype.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S14",
        "courseName": "Advanced Embedded & Industrial Automation",
        "modules": [
          "M01 Real-time firmware and scheduling",
          "M02 Actuator control and fault handling",
          "M03 Connectivity and system testing"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Real-time firmware and scheduling",
            "raw": "M01 Real-time firmware and scheduling"
          },
          {
            "code": "M02",
            "title": "Actuator control and fault handling",
            "raw": "M02 Actuator control and fault handling"
          },
          {
            "code": "M03",
            "title": "Connectivity and system testing",
            "raw": "M03 Connectivity and system testing"
          }
        ],
        "project": "Reliable sensor-actuator system with fault handling.",
        "origin": "New proposal",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P09",
    "name": "Industrial IoT Engineering",
    "trackId": "T03",
    "trackName": "Industrial IoT & Embedded Systems",
    "capstone": "Industrial telemetry and alarms",
    "courseCount": 10,
    "estimatedWeeks": 27,
    "duration": "About 27 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 5,
      "Enrichment": 4,
      "Specialisation": 1
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F06",
        "courseName": "Embedded Systems Fundamentals",
        "modules": [
          "M01 Arduino, Electronics & Timing",
          "M02 Sensors & Automation",
          "M03 Communication Buses"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Arduino, Electronics & Timing",
            "raw": "M01 Arduino, Electronics & Timing"
          },
          {
            "code": "M02",
            "title": "Sensors & Automation",
            "raw": "M02 Sensors & Automation"
          },
          {
            "code": "M03",
            "title": "Communication Buses",
            "raw": "M03 Communication Buses"
          }
        ],
        "project": "Sensor interface on a microcontroller; include low-voltage lab safety.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F04",
        "courseName": "Networking & Communication Fundamentals",
        "modules": [
          "M01 IP addressing and network layers",
          "M02 TCP/UDP and DNS",
          "M03 HTTP, TLS and network diagnostics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "IP addressing and network layers",
            "raw": "M01 IP addressing and network layers"
          },
          {
            "code": "M02",
            "title": "TCP/UDP and DNS",
            "raw": "M02 TCP/UDP and DNS"
          },
          {
            "code": "M03",
            "title": "HTTP, TLS and network diagnostics",
            "raw": "M03 HTTP, TLS and network diagnostics"
          }
        ],
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F03",
        "courseName": "Linux & Computing Fundamentals",
        "modules": [
          "M01 Linux shell and filesystem",
          "M02 Processes, permissions and services",
          "M03 System resources and troubleshooting"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Linux shell and filesystem",
            "raw": "M01 Linux shell and filesystem"
          },
          {
            "code": "M02",
            "title": "Processes, permissions and services",
            "raw": "M02 Processes, permissions and services"
          },
          {
            "code": "M03",
            "title": "System resources and troubleshooting",
            "raw": "M03 System resources and troubleshooting"
          }
        ],
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E08",
        "courseName": "Industrial Sensors & Instrumentation",
        "modules": [
          "M01 Industrial Sensors",
          "M02 Calibration & Selection"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Industrial Sensors",
            "raw": "M01 Industrial Sensors"
          },
          {
            "code": "M02",
            "title": "Calibration & Selection",
            "raw": "M02 Calibration & Selection"
          }
        ],
        "project": "Sensor selection and calibration study.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 7,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E01",
        "courseName": "Backend Development & IoT Communication",
        "modules": [
          "M01 Web Applications",
          "M02 IoT Messaging with MQTT"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Web Applications",
            "raw": "M01 Web Applications"
          },
          {
            "code": "M02",
            "title": "IoT Messaging with MQTT",
            "raw": "M02 IoT Messaging with MQTT"
          }
        ],
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 8,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E09",
        "courseName": "Industrial IoT & Data Integration",
        "modules": [
          "M01 Industrial Protocols",
          "M02 IIoT Data Flow & Visualisation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Industrial Protocols",
            "raw": "M01 Industrial Protocols"
          },
          {
            "code": "M02",
            "title": "IIoT Data Flow & Visualisation",
            "raw": "M02 IIoT Data Flow & Visualisation"
          }
        ],
        "project": "Modbus/MQTT telemetry dashboard.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 9,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E06",
        "courseName": "Containerisation & Application Deployment",
        "modules": [
          "M01 Images and containers",
          "M02 Networking, volumes and Compose",
          "M03 Registries, deployment and logs"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Images and containers",
            "raw": "M01 Images and containers"
          },
          {
            "code": "M02",
            "title": "Networking, volumes and Compose",
            "raw": "M02 Networking, volumes and Compose"
          },
          {
            "code": "M03",
            "title": "Registries, deployment and logs",
            "raw": "M03 Registries, deployment and logs"
          }
        ],
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 10,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S15",
        "courseName": "Industrial IoT Solution Engineering",
        "modules": [
          "M01 Gateway and protocol integration",
          "M02 Telemetry storage and alarms",
          "M03 Authentication, resilience and acceptance tests"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Gateway and protocol integration",
            "raw": "M01 Gateway and protocol integration"
          },
          {
            "code": "M02",
            "title": "Telemetry storage and alarms",
            "raw": "M02 Telemetry storage and alarms"
          },
          {
            "code": "M03",
            "title": "Authentication, resilience and acceptance tests",
            "raw": "M03 Authentication, resilience and acceptance tests"
          }
        ],
        "project": "Integrated industrial telemetry with alarms and security.",
        "origin": "New proposal",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P10",
    "name": "Industrial Edge AI",
    "trackId": "T03",
    "trackName": "Industrial IoT & Embedded Systems",
    "capstone": "Sensor anomaly detection at the edge",
    "courseCount": 18,
    "estimatedWeeks": 54,
    "duration": "About 54 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 9,
      "Enrichment": 6,
      "Specialisation": 3
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F03",
        "courseName": "Linux & Computing Fundamentals",
        "modules": [
          "M01 Linux shell and filesystem",
          "M02 Processes, permissions and services",
          "M03 System resources and troubleshooting"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Linux shell and filesystem",
            "raw": "M01 Linux shell and filesystem"
          },
          {
            "code": "M02",
            "title": "Processes, permissions and services",
            "raw": "M02 Processes, permissions and services"
          },
          {
            "code": "M03",
            "title": "System resources and troubleshooting",
            "raw": "M03 System resources and troubleshooting"
          }
        ],
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F04",
        "courseName": "Networking & Communication Fundamentals",
        "modules": [
          "M01 IP addressing and network layers",
          "M02 TCP/UDP and DNS",
          "M03 HTTP, TLS and network diagnostics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "IP addressing and network layers",
            "raw": "M01 IP addressing and network layers"
          },
          {
            "code": "M02",
            "title": "TCP/UDP and DNS",
            "raw": "M02 TCP/UDP and DNS"
          },
          {
            "code": "M03",
            "title": "HTTP, TLS and network diagnostics",
            "raw": "M03 HTTP, TLS and network diagnostics"
          }
        ],
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F09",
        "courseName": "Edge Computing Fundamentals",
        "modules": [
          "M01 Foundations & Edge AI",
          "M02 Edge Computing & Hardware"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Foundations & Edge AI",
            "raw": "M01 Foundations & Edge AI"
          },
          {
            "code": "M02",
            "title": "Edge Computing & Hardware",
            "raw": "M02 Edge Computing & Hardware"
          }
        ],
        "project": "Compare compute platforms for a given workload.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F02",
        "courseName": "Applied Python & Data Processing",
        "modules": [
          "M01 Data Processing"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Data Processing",
            "raw": "M01 Data Processing"
          }
        ],
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original",
        "estimatedWeeks": 1,
        "duration": "About 1 week, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F05",
        "courseName": "Mathematics for AI & Engineering",
        "modules": [
          "M01 Vectors, matrices and transforms",
          "M02 Probability and descriptive statistics",
          "M03 Optimisation and error metrics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Vectors, matrices and transforms",
            "raw": "M01 Vectors, matrices and transforms"
          },
          {
            "code": "M02",
            "title": "Probability and descriptive statistics",
            "raw": "M02 Probability and descriptive statistics"
          },
          {
            "code": "M03",
            "title": "Optimisation and error metrics",
            "raw": "M03 Optimisation and error metrics"
          }
        ],
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 7,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F07",
        "courseName": "Machine Learning Fundamentals",
        "modules": [
          "M01 AI & ML Introduction",
          "M02 Data Preparation",
          "M03 Supervised Learning",
          "M04 Unsupervised Learning"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "AI & ML Introduction",
            "raw": "M01 AI & ML Introduction"
          },
          {
            "code": "M02",
            "title": "Data Preparation",
            "raw": "M02 Data Preparation"
          },
          {
            "code": "M03",
            "title": "Supervised Learning",
            "raw": "M03 Supervised Learning"
          },
          {
            "code": "M04",
            "title": "Unsupervised Learning",
            "raw": "M04 Unsupervised Learning"
          }
        ],
        "project": "Train and compare baseline models.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 8,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 9,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F06",
        "courseName": "Embedded Systems Fundamentals",
        "modules": [
          "M01 Arduino, Electronics & Timing",
          "M02 Sensors & Automation",
          "M03 Communication Buses"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Arduino, Electronics & Timing",
            "raw": "M01 Arduino, Electronics & Timing"
          },
          {
            "code": "M02",
            "title": "Sensors & Automation",
            "raw": "M02 Sensors & Automation"
          },
          {
            "code": "M03",
            "title": "Communication Buses",
            "raw": "M03 Communication Buses"
          }
        ],
        "project": "Sensor interface on a microcontroller; include low-voltage lab safety.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 10,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E03",
        "courseName": "Deep Learning Fundamentals",
        "modules": [
          "M01 Neural Networks & PyTorch",
          "M02 Frameworks & Model Export",
          "M03 Generative Models"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Neural Networks & PyTorch",
            "raw": "M01 Neural Networks & PyTorch"
          },
          {
            "code": "M02",
            "title": "Frameworks & Model Export",
            "raw": "M02 Frameworks & Model Export"
          },
          {
            "code": "M03",
            "title": "Generative Models",
            "raw": "M03 Generative Models"
          }
        ],
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 11,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E06",
        "courseName": "Containerisation & Application Deployment",
        "modules": [
          "M01 Images and containers",
          "M02 Networking, volumes and Compose",
          "M03 Registries, deployment and logs"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Images and containers",
            "raw": "M01 Images and containers"
          },
          {
            "code": "M02",
            "title": "Networking, volumes and Compose",
            "raw": "M02 Networking, volumes and Compose"
          },
          {
            "code": "M03",
            "title": "Registries, deployment and logs",
            "raw": "M03 Registries, deployment and logs"
          }
        ],
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 12,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E08",
        "courseName": "Industrial Sensors & Instrumentation",
        "modules": [
          "M01 Industrial Sensors",
          "M02 Calibration & Selection"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Industrial Sensors",
            "raw": "M01 Industrial Sensors"
          },
          {
            "code": "M02",
            "title": "Calibration & Selection",
            "raw": "M02 Calibration & Selection"
          }
        ],
        "project": "Sensor selection and calibration study.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 13,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E01",
        "courseName": "Backend Development & IoT Communication",
        "modules": [
          "M01 Web Applications",
          "M02 IoT Messaging with MQTT"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Web Applications",
            "raw": "M01 Web Applications"
          },
          {
            "code": "M02",
            "title": "IoT Messaging with MQTT",
            "raw": "M02 IoT Messaging with MQTT"
          }
        ],
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 14,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E09",
        "courseName": "Industrial IoT & Data Integration",
        "modules": [
          "M01 Industrial Protocols",
          "M02 IIoT Data Flow & Visualisation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Industrial Protocols",
            "raw": "M01 Industrial Protocols"
          },
          {
            "code": "M02",
            "title": "IIoT Data Flow & Visualisation",
            "raw": "M02 IIoT Data Flow & Visualisation"
          }
        ],
        "project": "Modbus/MQTT telemetry dashboard.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 15,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E02",
        "courseName": "Applied Machine Learning",
        "modules": [
          "M01 Evaluation & Model Selection",
          "M02 Reinforcement Learning Basics",
          "M03 Responsible AI",
          "M04 Mini Project"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Evaluation & Model Selection",
            "raw": "M01 Evaluation & Model Selection"
          },
          {
            "code": "M02",
            "title": "Reinforcement Learning Basics",
            "raw": "M02 Reinforcement Learning Basics"
          },
          {
            "code": "M03",
            "title": "Responsible AI",
            "raw": "M03 Responsible AI"
          },
          {
            "code": "M04",
            "title": "Mini Project",
            "raw": "M04 Mini Project"
          }
        ],
        "project": "Evaluated ML model with responsible AI report.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 16,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S01",
        "courseName": "Edge AI Engineering",
        "modules": [
          "M01 Hardware & Optimisation",
          "M02 Edge AI Deployment",
          "M03 Data Management",
          "M04 Security & Privacy",
          "M05 Applications & Capstone",
          "M06 Edge AI & Computer Vision",
          "M07 Industrial Edge AI Integration"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Hardware & Optimisation",
            "raw": "M01 Hardware & Optimisation"
          },
          {
            "code": "M02",
            "title": "Edge AI Deployment",
            "raw": "M02 Edge AI Deployment"
          },
          {
            "code": "M03",
            "title": "Data Management",
            "raw": "M03 Data Management"
          },
          {
            "code": "M04",
            "title": "Security & Privacy",
            "raw": "M04 Security & Privacy"
          },
          {
            "code": "M05",
            "title": "Applications & Capstone",
            "raw": "M05 Applications & Capstone"
          },
          {
            "code": "M06",
            "title": "Edge AI & Computer Vision",
            "raw": "M06 Edge AI & Computer Vision"
          },
          {
            "code": "M07",
            "title": "Industrial Edge AI Integration",
            "raw": "M07 Industrial Edge AI Integration"
          }
        ],
        "project": "Deploy and benchmark an edge AI pipeline.",
        "origin": "Restructured original",
        "estimatedWeeks": 6,
        "duration": "About 6 weeks, 1–2 hours a day"
      },
      {
        "seq": 17,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S15",
        "courseName": "Industrial IoT Solution Engineering",
        "modules": [
          "M01 Gateway and protocol integration",
          "M02 Telemetry storage and alarms",
          "M03 Authentication, resilience and acceptance tests"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Gateway and protocol integration",
            "raw": "M01 Gateway and protocol integration"
          },
          {
            "code": "M02",
            "title": "Telemetry storage and alarms",
            "raw": "M02 Telemetry storage and alarms"
          },
          {
            "code": "M03",
            "title": "Authentication, resilience and acceptance tests",
            "raw": "M03 Authentication, resilience and acceptance tests"
          }
        ],
        "project": "Integrated industrial telemetry with alarms and security.",
        "origin": "New proposal",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 18,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S12",
        "courseName": "Predictive Analytics & Anomaly Detection",
        "modules": [
          "M01 Time-series preparation and baselines",
          "M02 Unsupervised anomaly detection",
          "M03 Forecasting and evaluation",
          "M04 Alert integration"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Time-series preparation and baselines",
            "raw": "M01 Time-series preparation and baselines"
          },
          {
            "code": "M02",
            "title": "Unsupervised anomaly detection",
            "raw": "M02 Unsupervised anomaly detection"
          },
          {
            "code": "M03",
            "title": "Forecasting and evaluation",
            "raw": "M03 Forecasting and evaluation"
          },
          {
            "code": "M04",
            "title": "Alert integration",
            "raw": "M04 Alert integration"
          }
        ],
        "project": "Time-series anomaly detector with evaluation.",
        "origin": "New proposal",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P11",
    "name": "Robotics Software Engineering",
    "trackId": "T04",
    "trackName": "Robotics & Physical AI",
    "capstone": "ROS 2 robot integration",
    "courseCount": 8,
    "estimatedWeeks": 23,
    "duration": "About 23 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 5,
      "Enrichment": 2,
      "Specialisation": 1
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F03",
        "courseName": "Linux & Computing Fundamentals",
        "modules": [
          "M01 Linux shell and filesystem",
          "M02 Processes, permissions and services",
          "M03 System resources and troubleshooting"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Linux shell and filesystem",
            "raw": "M01 Linux shell and filesystem"
          },
          {
            "code": "M02",
            "title": "Processes, permissions and services",
            "raw": "M02 Processes, permissions and services"
          },
          {
            "code": "M03",
            "title": "System resources and troubleshooting",
            "raw": "M03 System resources and troubleshooting"
          }
        ],
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F05",
        "courseName": "Mathematics for AI & Engineering",
        "modules": [
          "M01 Vectors, matrices and transforms",
          "M02 Probability and descriptive statistics",
          "M03 Optimisation and error metrics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Vectors, matrices and transforms",
            "raw": "M01 Vectors, matrices and transforms"
          },
          {
            "code": "M02",
            "title": "Probability and descriptive statistics",
            "raw": "M02 Probability and descriptive statistics"
          },
          {
            "code": "M03",
            "title": "Optimisation and error metrics",
            "raw": "M03 Optimisation and error metrics"
          }
        ],
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F04",
        "courseName": "Networking & Communication Fundamentals",
        "modules": [
          "M01 IP addressing and network layers",
          "M02 TCP/UDP and DNS",
          "M03 HTTP, TLS and network diagnostics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "IP addressing and network layers",
            "raw": "M01 IP addressing and network layers"
          },
          {
            "code": "M02",
            "title": "TCP/UDP and DNS",
            "raw": "M02 TCP/UDP and DNS"
          },
          {
            "code": "M03",
            "title": "HTTP, TLS and network diagnostics",
            "raw": "M03 HTTP, TLS and network diagnostics"
          }
        ],
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E11",
        "courseName": "Robotics & ROS Fundamentals",
        "modules": [
          "M01 Physical AI, Sensors & ROS 2"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Physical AI, Sensors & ROS 2",
            "raw": "M01 Physical AI, Sensors & ROS 2"
          }
        ],
        "project": "ROS 2 simulated robot with sensor topics.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 7,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E06",
        "courseName": "Containerisation & Application Deployment",
        "modules": [
          "M01 Images and containers",
          "M02 Networking, volumes and Compose",
          "M03 Registries, deployment and logs"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Images and containers",
            "raw": "M01 Images and containers"
          },
          {
            "code": "M02",
            "title": "Networking, volumes and Compose",
            "raw": "M02 Networking, volumes and Compose"
          },
          {
            "code": "M03",
            "title": "Registries, deployment and logs",
            "raw": "M03 Registries, deployment and logs"
          }
        ],
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 8,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S16",
        "courseName": "Robotics Software Integration",
        "modules": [
          "M01 ROS 2 packages, services and actions",
          "M02 Lifecycle and diagnostics",
          "M03 Launch, testing and integration"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "ROS 2 packages, services and actions",
            "raw": "M01 ROS 2 packages, services and actions"
          },
          {
            "code": "M02",
            "title": "Lifecycle and diagnostics",
            "raw": "M02 Lifecycle and diagnostics"
          },
          {
            "code": "M03",
            "title": "Launch, testing and integration",
            "raw": "M03 Launch, testing and integration"
          }
        ],
        "project": "ROS 2 package with lifecycle, diagnostics and integration tests.",
        "origin": "New proposal",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P12",
    "name": "Autonomous Robotics",
    "trackId": "T04",
    "trackName": "Robotics & Physical AI",
    "capstone": "Autonomous navigation in simulation",
    "courseCount": 9,
    "estimatedWeeks": 25,
    "duration": "About 25 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 5,
      "Enrichment": 3,
      "Specialisation": 1
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F03",
        "courseName": "Linux & Computing Fundamentals",
        "modules": [
          "M01 Linux shell and filesystem",
          "M02 Processes, permissions and services",
          "M03 System resources and troubleshooting"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Linux shell and filesystem",
            "raw": "M01 Linux shell and filesystem"
          },
          {
            "code": "M02",
            "title": "Processes, permissions and services",
            "raw": "M02 Processes, permissions and services"
          },
          {
            "code": "M03",
            "title": "System resources and troubleshooting",
            "raw": "M03 System resources and troubleshooting"
          }
        ],
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F05",
        "courseName": "Mathematics for AI & Engineering",
        "modules": [
          "M01 Vectors, matrices and transforms",
          "M02 Probability and descriptive statistics",
          "M03 Optimisation and error metrics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Vectors, matrices and transforms",
            "raw": "M01 Vectors, matrices and transforms"
          },
          {
            "code": "M02",
            "title": "Probability and descriptive statistics",
            "raw": "M02 Probability and descriptive statistics"
          },
          {
            "code": "M03",
            "title": "Optimisation and error metrics",
            "raw": "M03 Optimisation and error metrics"
          }
        ],
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F02",
        "courseName": "Applied Python & Data Processing",
        "modules": [
          "M01 Data Processing"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Data Processing",
            "raw": "M01 Data Processing"
          }
        ],
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original",
        "estimatedWeeks": 1,
        "duration": "About 1 week, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F07",
        "courseName": "Machine Learning Fundamentals",
        "modules": [
          "M01 AI & ML Introduction",
          "M02 Data Preparation",
          "M03 Supervised Learning",
          "M04 Unsupervised Learning"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "AI & ML Introduction",
            "raw": "M01 AI & ML Introduction"
          },
          {
            "code": "M02",
            "title": "Data Preparation",
            "raw": "M02 Data Preparation"
          },
          {
            "code": "M03",
            "title": "Supervised Learning",
            "raw": "M03 Supervised Learning"
          },
          {
            "code": "M04",
            "title": "Unsupervised Learning",
            "raw": "M04 Unsupervised Learning"
          }
        ],
        "project": "Train and compare baseline models.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E11",
        "courseName": "Robotics & ROS Fundamentals",
        "modules": [
          "M01 Physical AI, Sensors & ROS 2"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Physical AI, Sensors & ROS 2",
            "raw": "M01 Physical AI, Sensors & ROS 2"
          }
        ],
        "project": "ROS 2 simulated robot with sensor topics.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 7,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E03",
        "courseName": "Deep Learning Fundamentals",
        "modules": [
          "M01 Neural Networks & PyTorch",
          "M02 Frameworks & Model Export",
          "M03 Generative Models"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Neural Networks & PyTorch",
            "raw": "M01 Neural Networks & PyTorch"
          },
          {
            "code": "M02",
            "title": "Frameworks & Model Export",
            "raw": "M02 Frameworks & Model Export"
          },
          {
            "code": "M03",
            "title": "Generative Models",
            "raw": "M03 Generative Models"
          }
        ],
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 8,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E04",
        "courseName": "Computer Vision",
        "modules": [
          "M01 Computer Vision"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Computer Vision",
            "raw": "M01 Computer Vision"
          }
        ],
        "project": "Train and evaluate a PPE detector.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 9,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S08",
        "courseName": "Autonomous Robotics & Physical AI",
        "modules": [
          "M01 Perception",
          "M02 State Estimation",
          "M03 Planning & Control",
          "M04 Learning for Physical Systems",
          "M05 Integration & Final Project"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Perception",
            "raw": "M01 Perception"
          },
          {
            "code": "M02",
            "title": "State Estimation",
            "raw": "M02 State Estimation"
          },
          {
            "code": "M03",
            "title": "Planning & Control",
            "raw": "M03 Planning & Control"
          },
          {
            "code": "M04",
            "title": "Learning for Physical Systems",
            "raw": "M04 Learning for Physical Systems"
          },
          {
            "code": "M05",
            "title": "Integration & Final Project",
            "raw": "M05 Integration & Final Project"
          }
        ],
        "project": "Simulated autonomous navigation with safety checks.",
        "origin": "Restructured original",
        "estimatedWeeks": 5,
        "duration": "About 5 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P13",
    "name": "Intelligent Robotic Perception",
    "trackId": "T04",
    "trackName": "Robotics & Physical AI",
    "capstone": "Sensor-fusion perception prototype",
    "courseCount": 9,
    "estimatedWeeks": 24,
    "duration": "About 24 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 5,
      "Enrichment": 3,
      "Specialisation": 1
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F03",
        "courseName": "Linux & Computing Fundamentals",
        "modules": [
          "M01 Linux shell and filesystem",
          "M02 Processes, permissions and services",
          "M03 System resources and troubleshooting"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Linux shell and filesystem",
            "raw": "M01 Linux shell and filesystem"
          },
          {
            "code": "M02",
            "title": "Processes, permissions and services",
            "raw": "M02 Processes, permissions and services"
          },
          {
            "code": "M03",
            "title": "System resources and troubleshooting",
            "raw": "M03 System resources and troubleshooting"
          }
        ],
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F05",
        "courseName": "Mathematics for AI & Engineering",
        "modules": [
          "M01 Vectors, matrices and transforms",
          "M02 Probability and descriptive statistics",
          "M03 Optimisation and error metrics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Vectors, matrices and transforms",
            "raw": "M01 Vectors, matrices and transforms"
          },
          {
            "code": "M02",
            "title": "Probability and descriptive statistics",
            "raw": "M02 Probability and descriptive statistics"
          },
          {
            "code": "M03",
            "title": "Optimisation and error metrics",
            "raw": "M03 Optimisation and error metrics"
          }
        ],
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F02",
        "courseName": "Applied Python & Data Processing",
        "modules": [
          "M01 Data Processing"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Data Processing",
            "raw": "M01 Data Processing"
          }
        ],
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original",
        "estimatedWeeks": 1,
        "duration": "About 1 week, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F07",
        "courseName": "Machine Learning Fundamentals",
        "modules": [
          "M01 AI & ML Introduction",
          "M02 Data Preparation",
          "M03 Supervised Learning",
          "M04 Unsupervised Learning"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "AI & ML Introduction",
            "raw": "M01 AI & ML Introduction"
          },
          {
            "code": "M02",
            "title": "Data Preparation",
            "raw": "M02 Data Preparation"
          },
          {
            "code": "M03",
            "title": "Supervised Learning",
            "raw": "M03 Supervised Learning"
          },
          {
            "code": "M04",
            "title": "Unsupervised Learning",
            "raw": "M04 Unsupervised Learning"
          }
        ],
        "project": "Train and compare baseline models.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E11",
        "courseName": "Robotics & ROS Fundamentals",
        "modules": [
          "M01 Physical AI, Sensors & ROS 2"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Physical AI, Sensors & ROS 2",
            "raw": "M01 Physical AI, Sensors & ROS 2"
          }
        ],
        "project": "ROS 2 simulated robot with sensor topics.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 7,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E03",
        "courseName": "Deep Learning Fundamentals",
        "modules": [
          "M01 Neural Networks & PyTorch",
          "M02 Frameworks & Model Export",
          "M03 Generative Models"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Neural Networks & PyTorch",
            "raw": "M01 Neural Networks & PyTorch"
          },
          {
            "code": "M02",
            "title": "Frameworks & Model Export",
            "raw": "M02 Frameworks & Model Export"
          },
          {
            "code": "M03",
            "title": "Generative Models",
            "raw": "M03 Generative Models"
          }
        ],
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 8,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E04",
        "courseName": "Computer Vision",
        "modules": [
          "M01 Computer Vision"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Computer Vision",
            "raw": "M01 Computer Vision"
          }
        ],
        "project": "Train and evaluate a PPE detector.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 9,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S17",
        "courseName": "Robotic Perception & Sensor Fusion",
        "modules": [
          "M01 Camera/depth calibration and coordinates",
          "M02 Sensor fusion and state estimation",
          "M03 Perception validation and error analysis"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Camera/depth calibration and coordinates",
            "raw": "M01 Camera/depth calibration and coordinates"
          },
          {
            "code": "M02",
            "title": "Sensor fusion and state estimation",
            "raw": "M02 Sensor fusion and state estimation"
          },
          {
            "code": "M03",
            "title": "Perception validation and error analysis",
            "raw": "M03 Perception validation and error analysis"
          }
        ],
        "project": "Fuse simulated camera/depth and inertial data; measure error.",
        "origin": "New proposal",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P14",
    "name": "XR Application Engineering",
    "trackId": "T05",
    "trackName": "Extended Reality & Human–Machine Interfaces",
    "capstone": "Industrial AR guidance application",
    "courseCount": 4,
    "estimatedWeeks": 12,
    "duration": "About 12 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 2,
      "Enrichment": 1,
      "Specialisation": 1
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E12",
        "courseName": "XR Development Fundamentals",
        "modules": [
          "M01 XR Foundations & Unity",
          "M02 Tracking & Interaction",
          "M03 Rendering & Performance"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "XR Foundations & Unity",
            "raw": "M01 XR Foundations & Unity"
          },
          {
            "code": "M02",
            "title": "Tracking & Interaction",
            "raw": "M02 Tracking & Interaction"
          },
          {
            "code": "M03",
            "title": "Rendering & Performance",
            "raw": "M03 Rendering & Performance"
          }
        ],
        "project": "Interactive anchored AR scene.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S09",
        "courseName": "Advanced XR Application Development",
        "modules": [
          "M01 Platform Tracking APIs & Passthrough",
          "M02 Spatial UI & Use Cases",
          "M03 Development & Delivery"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Platform Tracking APIs & Passthrough",
            "raw": "M01 Platform Tracking APIs & Passthrough"
          },
          {
            "code": "M02",
            "title": "Spatial UI & Use Cases",
            "raw": "M02 Spatial UI & Use Cases"
          },
          {
            "code": "M03",
            "title": "Development & Delivery",
            "raw": "M03 Development & Delivery"
          }
        ],
        "project": "Tested spatial interface with performance report.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P15",
    "name": "Intelligent Human–Machine Interfaces",
    "trackId": "T05",
    "trackName": "Extended Reality & Human–Machine Interfaces",
    "capstone": "XR assistant with tool integration",
    "courseCount": 14,
    "estimatedWeeks": 42,
    "duration": "About 42 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 7,
      "Enrichment": 5,
      "Specialisation": 2
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F02",
        "courseName": "Applied Python & Data Processing",
        "modules": [
          "M01 Data Processing"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Data Processing",
            "raw": "M01 Data Processing"
          }
        ],
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original",
        "estimatedWeeks": 1,
        "duration": "About 1 week, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F05",
        "courseName": "Mathematics for AI & Engineering",
        "modules": [
          "M01 Vectors, matrices and transforms",
          "M02 Probability and descriptive statistics",
          "M03 Optimisation and error metrics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Vectors, matrices and transforms",
            "raw": "M01 Vectors, matrices and transforms"
          },
          {
            "code": "M02",
            "title": "Probability and descriptive statistics",
            "raw": "M02 Probability and descriptive statistics"
          },
          {
            "code": "M03",
            "title": "Optimisation and error metrics",
            "raw": "M03 Optimisation and error metrics"
          }
        ],
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F07",
        "courseName": "Machine Learning Fundamentals",
        "modules": [
          "M01 AI & ML Introduction",
          "M02 Data Preparation",
          "M03 Supervised Learning",
          "M04 Unsupervised Learning"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "AI & ML Introduction",
            "raw": "M01 AI & ML Introduction"
          },
          {
            "code": "M02",
            "title": "Data Preparation",
            "raw": "M02 Data Preparation"
          },
          {
            "code": "M03",
            "title": "Supervised Learning",
            "raw": "M03 Supervised Learning"
          },
          {
            "code": "M04",
            "title": "Unsupervised Learning",
            "raw": "M04 Unsupervised Learning"
          }
        ],
        "project": "Train and compare baseline models.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F04",
        "courseName": "Networking & Communication Fundamentals",
        "modules": [
          "M01 IP addressing and network layers",
          "M02 TCP/UDP and DNS",
          "M03 HTTP, TLS and network diagnostics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "IP addressing and network layers",
            "raw": "M01 IP addressing and network layers"
          },
          {
            "code": "M02",
            "title": "TCP/UDP and DNS",
            "raw": "M02 TCP/UDP and DNS"
          },
          {
            "code": "M03",
            "title": "HTTP, TLS and network diagnostics",
            "raw": "M03 HTTP, TLS and network diagnostics"
          }
        ],
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 7,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F03",
        "courseName": "Linux & Computing Fundamentals",
        "modules": [
          "M01 Linux shell and filesystem",
          "M02 Processes, permissions and services",
          "M03 System resources and troubleshooting"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Linux shell and filesystem",
            "raw": "M01 Linux shell and filesystem"
          },
          {
            "code": "M02",
            "title": "Processes, permissions and services",
            "raw": "M02 Processes, permissions and services"
          },
          {
            "code": "M03",
            "title": "System resources and troubleshooting",
            "raw": "M03 System resources and troubleshooting"
          }
        ],
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 8,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E12",
        "courseName": "XR Development Fundamentals",
        "modules": [
          "M01 XR Foundations & Unity",
          "M02 Tracking & Interaction",
          "M03 Rendering & Performance"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "XR Foundations & Unity",
            "raw": "M01 XR Foundations & Unity"
          },
          {
            "code": "M02",
            "title": "Tracking & Interaction",
            "raw": "M02 Tracking & Interaction"
          },
          {
            "code": "M03",
            "title": "Rendering & Performance",
            "raw": "M03 Rendering & Performance"
          }
        ],
        "project": "Interactive anchored AR scene.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 9,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E03",
        "courseName": "Deep Learning Fundamentals",
        "modules": [
          "M01 Neural Networks & PyTorch",
          "M02 Frameworks & Model Export",
          "M03 Generative Models"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Neural Networks & PyTorch",
            "raw": "M01 Neural Networks & PyTorch"
          },
          {
            "code": "M02",
            "title": "Frameworks & Model Export",
            "raw": "M02 Frameworks & Model Export"
          },
          {
            "code": "M03",
            "title": "Generative Models",
            "raw": "M03 Generative Models"
          }
        ],
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 10,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E05",
        "courseName": "NLP & Generative AI",
        "modules": [
          "M01 NLP & Transformers",
          "M02 LLM API Integration",
          "M03 RAG & AI Agents"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "NLP & Transformers",
            "raw": "M01 NLP & Transformers"
          },
          {
            "code": "M02",
            "title": "LLM API Integration",
            "raw": "M02 LLM API Integration"
          },
          {
            "code": "M03",
            "title": "RAG & AI Agents",
            "raw": "M03 RAG & AI Agents"
          }
        ],
        "project": "Build a document assistant with retrieval and evaluation.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 11,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E01",
        "courseName": "Backend Development & IoT Communication",
        "modules": [
          "M01 Web Applications",
          "M02 IoT Messaging with MQTT"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Web Applications",
            "raw": "M01 Web Applications"
          },
          {
            "code": "M02",
            "title": "IoT Messaging with MQTT",
            "raw": "M02 IoT Messaging with MQTT"
          }
        ],
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 12,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E06",
        "courseName": "Containerisation & Application Deployment",
        "modules": [
          "M01 Images and containers",
          "M02 Networking, volumes and Compose",
          "M03 Registries, deployment and logs"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Images and containers",
            "raw": "M01 Images and containers"
          },
          {
            "code": "M02",
            "title": "Networking, volumes and Compose",
            "raw": "M02 Networking, volumes and Compose"
          },
          {
            "code": "M03",
            "title": "Registries, deployment and logs",
            "raw": "M03 Registries, deployment and logs"
          }
        ],
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 13,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S09",
        "courseName": "Advanced XR Application Development",
        "modules": [
          "M01 Platform Tracking APIs & Passthrough",
          "M02 Spatial UI & Use Cases",
          "M03 Development & Delivery"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Platform Tracking APIs & Passthrough",
            "raw": "M01 Platform Tracking APIs & Passthrough"
          },
          {
            "code": "M02",
            "title": "Spatial UI & Use Cases",
            "raw": "M02 Spatial UI & Use Cases"
          },
          {
            "code": "M03",
            "title": "Development & Delivery",
            "raw": "M03 Development & Delivery"
          }
        ],
        "project": "Tested spatial interface with performance report.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 14,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S10",
        "courseName": "AI Tool Integration with MCP",
        "modules": [
          "M01 Introduction & Setup",
          "M02 Server Fundamentals",
          "M03 Resources, Prompts & Clients",
          "M04 Transports & Authorisation",
          "M05 External APIs",
          "M06 Final Project & Deployment"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Introduction & Setup",
            "raw": "M01 Introduction & Setup"
          },
          {
            "code": "M02",
            "title": "Server Fundamentals",
            "raw": "M02 Server Fundamentals"
          },
          {
            "code": "M03",
            "title": "Resources, Prompts & Clients",
            "raw": "M03 Resources, Prompts & Clients"
          },
          {
            "code": "M04",
            "title": "Transports & Authorisation",
            "raw": "M04 Transports & Authorisation"
          },
          {
            "code": "M05",
            "title": "External APIs",
            "raw": "M05 External APIs"
          },
          {
            "code": "M06",
            "title": "Final Project & Deployment",
            "raw": "M06 Final Project & Deployment"
          }
        ],
        "project": "Secure MCP tool server and client integration.",
        "origin": "Restructured original",
        "estimatedWeeks": 5,
        "duration": "About 5 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P16",
    "name": "Backend & AI Application Development",
    "trackId": "T06",
    "trackName": "Software & Intelligent Application Engineering",
    "capstone": "AI-enabled backend service",
    "courseCount": 13,
    "estimatedWeeks": 39,
    "duration": "About 39 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 7,
      "Enrichment": 4,
      "Specialisation": 2
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F04",
        "courseName": "Networking & Communication Fundamentals",
        "modules": [
          "M01 IP addressing and network layers",
          "M02 TCP/UDP and DNS",
          "M03 HTTP, TLS and network diagnostics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "IP addressing and network layers",
            "raw": "M01 IP addressing and network layers"
          },
          {
            "code": "M02",
            "title": "TCP/UDP and DNS",
            "raw": "M02 TCP/UDP and DNS"
          },
          {
            "code": "M03",
            "title": "HTTP, TLS and network diagnostics",
            "raw": "M03 HTTP, TLS and network diagnostics"
          }
        ],
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F03",
        "courseName": "Linux & Computing Fundamentals",
        "modules": [
          "M01 Linux shell and filesystem",
          "M02 Processes, permissions and services",
          "M03 System resources and troubleshooting"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Linux shell and filesystem",
            "raw": "M01 Linux shell and filesystem"
          },
          {
            "code": "M02",
            "title": "Processes, permissions and services",
            "raw": "M02 Processes, permissions and services"
          },
          {
            "code": "M03",
            "title": "System resources and troubleshooting",
            "raw": "M03 System resources and troubleshooting"
          }
        ],
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F02",
        "courseName": "Applied Python & Data Processing",
        "modules": [
          "M01 Data Processing"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Data Processing",
            "raw": "M01 Data Processing"
          }
        ],
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original",
        "estimatedWeeks": 1,
        "duration": "About 1 week, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F05",
        "courseName": "Mathematics for AI & Engineering",
        "modules": [
          "M01 Vectors, matrices and transforms",
          "M02 Probability and descriptive statistics",
          "M03 Optimisation and error metrics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Vectors, matrices and transforms",
            "raw": "M01 Vectors, matrices and transforms"
          },
          {
            "code": "M02",
            "title": "Probability and descriptive statistics",
            "raw": "M02 Probability and descriptive statistics"
          },
          {
            "code": "M03",
            "title": "Optimisation and error metrics",
            "raw": "M03 Optimisation and error metrics"
          }
        ],
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 7,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F07",
        "courseName": "Machine Learning Fundamentals",
        "modules": [
          "M01 AI & ML Introduction",
          "M02 Data Preparation",
          "M03 Supervised Learning",
          "M04 Unsupervised Learning"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "AI & ML Introduction",
            "raw": "M01 AI & ML Introduction"
          },
          {
            "code": "M02",
            "title": "Data Preparation",
            "raw": "M02 Data Preparation"
          },
          {
            "code": "M03",
            "title": "Supervised Learning",
            "raw": "M03 Supervised Learning"
          },
          {
            "code": "M04",
            "title": "Unsupervised Learning",
            "raw": "M04 Unsupervised Learning"
          }
        ],
        "project": "Train and compare baseline models.",
        "origin": "Restructured original",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 8,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E01",
        "courseName": "Backend Development & IoT Communication",
        "modules": [
          "M01 Web Applications",
          "M02 IoT Messaging with MQTT"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Web Applications",
            "raw": "M01 Web Applications"
          },
          {
            "code": "M02",
            "title": "IoT Messaging with MQTT",
            "raw": "M02 IoT Messaging with MQTT"
          }
        ],
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 9,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E06",
        "courseName": "Containerisation & Application Deployment",
        "modules": [
          "M01 Images and containers",
          "M02 Networking, volumes and Compose",
          "M03 Registries, deployment and logs"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Images and containers",
            "raw": "M01 Images and containers"
          },
          {
            "code": "M02",
            "title": "Networking, volumes and Compose",
            "raw": "M02 Networking, volumes and Compose"
          },
          {
            "code": "M03",
            "title": "Registries, deployment and logs",
            "raw": "M03 Registries, deployment and logs"
          }
        ],
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 10,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E03",
        "courseName": "Deep Learning Fundamentals",
        "modules": [
          "M01 Neural Networks & PyTorch",
          "M02 Frameworks & Model Export",
          "M03 Generative Models"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Neural Networks & PyTorch",
            "raw": "M01 Neural Networks & PyTorch"
          },
          {
            "code": "M02",
            "title": "Frameworks & Model Export",
            "raw": "M02 Frameworks & Model Export"
          },
          {
            "code": "M03",
            "title": "Generative Models",
            "raw": "M03 Generative Models"
          }
        ],
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 11,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E05",
        "courseName": "NLP & Generative AI",
        "modules": [
          "M01 NLP & Transformers",
          "M02 LLM API Integration",
          "M03 RAG & AI Agents"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "NLP & Transformers",
            "raw": "M01 NLP & Transformers"
          },
          {
            "code": "M02",
            "title": "LLM API Integration",
            "raw": "M02 LLM API Integration"
          },
          {
            "code": "M03",
            "title": "RAG & AI Agents",
            "raw": "M03 RAG & AI Agents"
          }
        ],
        "project": "Build a document assistant with retrieval and evaluation.",
        "origin": "Restructured original",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 12,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S18",
        "courseName": "Production Backend & API Engineering",
        "modules": [
          "M01 API design and authentication",
          "M02 Persistence and asynchronous processing",
          "M03 Observability, tests and deployment"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "API design and authentication",
            "raw": "M01 API design and authentication"
          },
          {
            "code": "M02",
            "title": "Persistence and asynchronous processing",
            "raw": "M02 Persistence and asynchronous processing"
          },
          {
            "code": "M03",
            "title": "Observability, tests and deployment",
            "raw": "M03 Observability, tests and deployment"
          }
        ],
        "project": "Authenticated service with monitoring and integration tests.",
        "origin": "New proposal",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      },
      {
        "seq": 13,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S10",
        "courseName": "AI Tool Integration with MCP",
        "modules": [
          "M01 Introduction & Setup",
          "M02 Server Fundamentals",
          "M03 Resources, Prompts & Clients",
          "M04 Transports & Authorisation",
          "M05 External APIs",
          "M06 Final Project & Deployment"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Introduction & Setup",
            "raw": "M01 Introduction & Setup"
          },
          {
            "code": "M02",
            "title": "Server Fundamentals",
            "raw": "M02 Server Fundamentals"
          },
          {
            "code": "M03",
            "title": "Resources, Prompts & Clients",
            "raw": "M03 Resources, Prompts & Clients"
          },
          {
            "code": "M04",
            "title": "Transports & Authorisation",
            "raw": "M04 Transports & Authorisation"
          },
          {
            "code": "M05",
            "title": "External APIs",
            "raw": "M05 External APIs"
          },
          {
            "code": "M06",
            "title": "Final Project & Deployment",
            "raw": "M06 Final Project & Deployment"
          }
        ],
        "project": "Secure MCP tool server and client integration.",
        "origin": "Restructured original",
        "estimatedWeeks": 5,
        "duration": "About 5 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P17",
    "name": "Mobile Application Engineering",
    "trackId": "T06",
    "trackName": "Software & Intelligent Application Engineering",
    "capstone": "Offline-capable Android app",
    "courseCount": 6,
    "estimatedWeeks": 16,
    "duration": "About 16 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 3,
      "Enrichment": 2,
      "Specialisation": 1
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F04",
        "courseName": "Networking & Communication Fundamentals",
        "modules": [
          "M01 IP addressing and network layers",
          "M02 TCP/UDP and DNS",
          "M03 HTTP, TLS and network diagnostics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "IP addressing and network layers",
            "raw": "M01 IP addressing and network layers"
          },
          {
            "code": "M02",
            "title": "TCP/UDP and DNS",
            "raw": "M02 TCP/UDP and DNS"
          },
          {
            "code": "M03",
            "title": "HTTP, TLS and network diagnostics",
            "raw": "M03 HTTP, TLS and network diagnostics"
          }
        ],
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E13",
        "courseName": "Android Application Development",
        "modules": [
          "M01 Android Studio & Kotlin",
          "M02 App Architecture & UI"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Android Studio & Kotlin",
            "raw": "M01 Android Studio & Kotlin"
          },
          {
            "code": "M02",
            "title": "App Architecture & UI",
            "raw": "M02 App Architecture & UI"
          }
        ],
        "project": "Android application with tested UI.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E01",
        "courseName": "Backend Development & IoT Communication",
        "modules": [
          "M01 Web Applications",
          "M02 IoT Messaging with MQTT"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Web Applications",
            "raw": "M01 Web Applications"
          },
          {
            "code": "M02",
            "title": "IoT Messaging with MQTT",
            "raw": "M02 IoT Messaging with MQTT"
          }
        ],
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S19",
        "courseName": "Advanced Mobile Application Engineering",
        "modules": [
          "M01 Mobile architecture and state management",
          "M02 Offline storage and synchronisation",
          "M03 Secure connectivity, testing and release"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Mobile architecture and state management",
            "raw": "M01 Mobile architecture and state management"
          },
          {
            "code": "M02",
            "title": "Offline storage and synchronisation",
            "raw": "M02 Offline storage and synchronisation"
          },
          {
            "code": "M03",
            "title": "Secure connectivity, testing and release",
            "raw": "M03 Secure connectivity, testing and release"
          }
        ],
        "project": "Offline-capable mobile app with secure API integration.",
        "origin": "New proposal",
        "estimatedWeeks": 4,
        "duration": "About 4 weeks, 1–2 hours a day"
      }
    ]
  },
  {
    "id": "P18",
    "name": "Connected Worker Applications",
    "trackId": "T06",
    "trackName": "Software & Intelligent Application Engineering",
    "capstone": "Connected worker mobile application",
    "courseCount": 6,
    "estimatedWeeks": 17,
    "duration": "About 17 weeks total, 1–2 hours a day",
    "segmentCounts": {
      "Foundation": 3,
      "Enrichment": 2,
      "Specialisation": 1
    },
    "entries": [
      {
        "seq": 1,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F01",
        "courseName": "Python Programming Fundamentals",
        "modules": [
          "M01 Python Basics",
          "M02 Intermediate Python"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Python Basics",
            "raw": "M01 Python Basics"
          },
          {
            "code": "M02",
            "title": "Intermediate Python",
            "raw": "M02 Intermediate Python"
          }
        ],
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 2,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F08",
        "courseName": "Software Engineering Fundamentals",
        "modules": [
          "M01 Git and collaborative workflows",
          "M02 Software structure and code review",
          "M03 Testing, debugging and documentation"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Git and collaborative workflows",
            "raw": "M01 Git and collaborative workflows"
          },
          {
            "code": "M02",
            "title": "Software structure and code review",
            "raw": "M02 Software structure and code review"
          },
          {
            "code": "M03",
            "title": "Testing, debugging and documentation",
            "raw": "M03 Testing, debugging and documentation"
          }
        ],
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 3,
        "segment": "Foundation",
        "levelLabel": "Foundational",
        "courseId": "F04",
        "courseName": "Networking & Communication Fundamentals",
        "modules": [
          "M01 IP addressing and network layers",
          "M02 TCP/UDP and DNS",
          "M03 HTTP, TLS and network diagnostics"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "IP addressing and network layers",
            "raw": "M01 IP addressing and network layers"
          },
          {
            "code": "M02",
            "title": "TCP/UDP and DNS",
            "raw": "M02 TCP/UDP and DNS"
          },
          {
            "code": "M03",
            "title": "HTTP, TLS and network diagnostics",
            "raw": "M03 HTTP, TLS and network diagnostics"
          }
        ],
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal",
        "estimatedWeeks": 3,
        "duration": "About 3 weeks, 1–2 hours a day"
      },
      {
        "seq": 4,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E13",
        "courseName": "Android Application Development",
        "modules": [
          "M01 Android Studio & Kotlin",
          "M02 App Architecture & UI"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Android Studio & Kotlin",
            "raw": "M01 Android Studio & Kotlin"
          },
          {
            "code": "M02",
            "title": "App Architecture & UI",
            "raw": "M02 App Architecture & UI"
          }
        ],
        "project": "Android application with tested UI.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 5,
        "segment": "Enrichment",
        "levelLabel": "Intermediate",
        "courseId": "E01",
        "courseName": "Backend Development & IoT Communication",
        "modules": [
          "M01 Web Applications",
          "M02 IoT Messaging with MQTT"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "Web Applications",
            "raw": "M01 Web Applications"
          },
          {
            "code": "M02",
            "title": "IoT Messaging with MQTT",
            "raw": "M02 IoT Messaging with MQTT"
          }
        ],
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original",
        "estimatedWeeks": 2,
        "duration": "About 2 weeks, 1–2 hours a day"
      },
      {
        "seq": 6,
        "segment": "Specialisation",
        "levelLabel": "Advanced",
        "courseId": "S11",
        "courseName": "Connected Worker Application Development",
        "modules": [
          "M01 SDK Integration",
          "M02 Mock Server & Testing",
          "M03 Authentication & Live Stream",
          "M04 Calling, Camera, Devices & AI",
          "M05 Capstone Integration"
        ],
        "moduleItems": [
          {
            "code": "M01",
            "title": "SDK Integration",
            "raw": "M01 SDK Integration"
          },
          {
            "code": "M02",
            "title": "Mock Server & Testing",
            "raw": "M02 Mock Server & Testing"
          },
          {
            "code": "M03",
            "title": "Authentication & Live Stream",
            "raw": "M03 Authentication & Live Stream"
          },
          {
            "code": "M04",
            "title": "Calling, Camera, Devices & AI",
            "raw": "M04 Calling, Camera, Devices & AI"
          },
          {
            "code": "M05",
            "title": "Capstone Integration",
            "raw": "M05 Capstone Integration"
          }
        ],
        "project": "Industrial Android application using iota-dm SDK.",
        "origin": "Restructured original",
        "estimatedWeeks": 5,
        "duration": "About 5 weeks, 1–2 hours a day"
      }
    ]
  }
];

export const COURSES = [
  {
    "id": "F01",
    "title": "Python Programming Fundamentals",
    "segment": "Foundation",
    "levelLabel": "Foundational",
    "modules": [
      "M01 Python Basics",
      "M02 Intermediate Python"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Python Basics",
        "raw": "M01 Python Basics"
      },
      {
        "code": "M02",
        "title": "Intermediate Python",
        "raw": "M02 Intermediate Python"
      }
    ],
    "project": "Tested command-line application; focus on programming, not frameworks.",
    "origin": "Restructured original",
    "estimatedWeeks": 2,
    "duration": "About 2 weeks, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T02",
      "T03",
      "T04",
      "T05",
      "T06"
    ],
    "pathwayIds": [
      "P01",
      "P02",
      "P03",
      "P04",
      "P05",
      "P06",
      "P07",
      "P09",
      "P10",
      "P11",
      "P12",
      "P13",
      "P14",
      "P15",
      "P16",
      "P17",
      "P18"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P01",
        "pathwayName": "Applied Machine Learning",
        "seq": 1,
        "capstone": "Predictive maintenance model"
      },
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P02",
        "pathwayName": "Computer Vision Engineering",
        "seq": 1,
        "capstone": "PPE or object detection video system"
      },
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P03",
        "pathwayName": "Generative AI & Intelligent Agents",
        "seq": 1,
        "capstone": "Document-grounded tool-enabled assistant"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P04",
        "pathwayName": "Intel Edge AI",
        "seq": 4,
        "capstone": "Optimised Intel inference pipeline"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P05",
        "pathwayName": "Qualcomm On-Device AI",
        "seq": 4,
        "capstone": "On-device vision application"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P06",
        "pathwayName": "High-Performance AI Systems",
        "seq": 1,
        "capstone": "Local inference service and benchmark"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P07",
        "pathwayName": "Edge Deployment & Orchestration",
        "seq": 4,
        "capstone": "Remote edge node fleet demo"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P09",
        "pathwayName": "Industrial IoT Engineering",
        "seq": 2,
        "capstone": "Industrial telemetry and alarms"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 4,
        "capstone": "Sensor anomaly detection at the edge"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P11",
        "pathwayName": "Robotics Software Engineering",
        "seq": 1,
        "capstone": "ROS 2 robot integration"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P12",
        "pathwayName": "Autonomous Robotics",
        "seq": 1,
        "capstone": "Autonomous navigation in simulation"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P13",
        "pathwayName": "Intelligent Robotic Perception",
        "seq": 1,
        "capstone": "Sensor-fusion perception prototype"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P14",
        "pathwayName": "XR Application Engineering",
        "seq": 1,
        "capstone": "Industrial AR guidance application"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P15",
        "pathwayName": "Intelligent Human–Machine Interfaces",
        "seq": 1,
        "capstone": "XR assistant with tool integration"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P16",
        "pathwayName": "Backend & AI Application Development",
        "seq": 1,
        "capstone": "AI-enabled backend service"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P17",
        "pathwayName": "Mobile Application Engineering",
        "seq": 1,
        "capstone": "Offline-capable Android app"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P18",
        "pathwayName": "Connected Worker Applications",
        "seq": 1,
        "capstone": "Connected worker mobile application"
      }
    ]
  },
  {
    "id": "F02",
    "title": "Applied Python & Data Processing",
    "segment": "Foundation",
    "levelLabel": "Foundational",
    "modules": [
      "M01 Data Processing"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Data Processing",
        "raw": "M01 Data Processing"
      }
    ],
    "project": "Clean and visualise a sensor dataset.",
    "origin": "Restructured original",
    "estimatedWeeks": 1,
    "duration": "About 1 week, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T02",
      "T03",
      "T04",
      "T05",
      "T06"
    ],
    "pathwayIds": [
      "P01",
      "P02",
      "P03",
      "P04",
      "P05",
      "P06",
      "P10",
      "P12",
      "P13",
      "P15",
      "P16"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P01",
        "pathwayName": "Applied Machine Learning",
        "seq": 2,
        "capstone": "Predictive maintenance model"
      },
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P02",
        "pathwayName": "Computer Vision Engineering",
        "seq": 2,
        "capstone": "PPE or object detection video system"
      },
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P03",
        "pathwayName": "Generative AI & Intelligent Agents",
        "seq": 2,
        "capstone": "Document-grounded tool-enabled assistant"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P04",
        "pathwayName": "Intel Edge AI",
        "seq": 5,
        "capstone": "Optimised Intel inference pipeline"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P05",
        "pathwayName": "Qualcomm On-Device AI",
        "seq": 5,
        "capstone": "On-device vision application"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P06",
        "pathwayName": "High-Performance AI Systems",
        "seq": 2,
        "capstone": "Local inference service and benchmark"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 5,
        "capstone": "Sensor anomaly detection at the edge"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P12",
        "pathwayName": "Autonomous Robotics",
        "seq": 4,
        "capstone": "Autonomous navigation in simulation"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P13",
        "pathwayName": "Intelligent Robotic Perception",
        "seq": 4,
        "capstone": "Sensor-fusion perception prototype"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P15",
        "pathwayName": "Intelligent Human–Machine Interfaces",
        "seq": 3,
        "capstone": "XR assistant with tool integration"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P16",
        "pathwayName": "Backend & AI Application Development",
        "seq": 5,
        "capstone": "AI-enabled backend service"
      }
    ]
  },
  {
    "id": "F03",
    "title": "Linux & Computing Fundamentals",
    "segment": "Foundation",
    "levelLabel": "Foundational",
    "modules": [
      "M01 Linux shell and filesystem",
      "M02 Processes, permissions and services",
      "M03 System resources and troubleshooting"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Linux shell and filesystem",
        "raw": "M01 Linux shell and filesystem"
      },
      {
        "code": "M02",
        "title": "Processes, permissions and services",
        "raw": "M02 Processes, permissions and services"
      },
      {
        "code": "M03",
        "title": "System resources and troubleshooting",
        "raw": "M03 System resources and troubleshooting"
      }
    ],
    "project": "Shell-based system health report; prerequisite bridge.",
    "origin": "New proposal",
    "estimatedWeeks": 3,
    "duration": "About 3 weeks, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T02",
      "T03",
      "T04",
      "T05",
      "T06"
    ],
    "pathwayIds": [
      "P02",
      "P03",
      "P04",
      "P05",
      "P06",
      "P07",
      "P09",
      "P10",
      "P11",
      "P12",
      "P13",
      "P15",
      "P16"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P02",
        "pathwayName": "Computer Vision Engineering",
        "seq": 6,
        "capstone": "PPE or object detection video system"
      },
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P03",
        "pathwayName": "Generative AI & Intelligent Agents",
        "seq": 7,
        "capstone": "Document-grounded tool-enabled assistant"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P04",
        "pathwayName": "Intel Edge AI",
        "seq": 1,
        "capstone": "Optimised Intel inference pipeline"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P05",
        "pathwayName": "Qualcomm On-Device AI",
        "seq": 1,
        "capstone": "On-device vision application"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P06",
        "pathwayName": "High-Performance AI Systems",
        "seq": 7,
        "capstone": "Local inference service and benchmark"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P07",
        "pathwayName": "Edge Deployment & Orchestration",
        "seq": 1,
        "capstone": "Remote edge node fleet demo"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P09",
        "pathwayName": "Industrial IoT Engineering",
        "seq": 5,
        "capstone": "Industrial telemetry and alarms"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 1,
        "capstone": "Sensor anomaly detection at the edge"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P11",
        "pathwayName": "Robotics Software Engineering",
        "seq": 2,
        "capstone": "ROS 2 robot integration"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P12",
        "pathwayName": "Autonomous Robotics",
        "seq": 2,
        "capstone": "Autonomous navigation in simulation"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P13",
        "pathwayName": "Intelligent Robotic Perception",
        "seq": 2,
        "capstone": "Sensor-fusion perception prototype"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P15",
        "pathwayName": "Intelligent Human–Machine Interfaces",
        "seq": 7,
        "capstone": "XR assistant with tool integration"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P16",
        "pathwayName": "Backend & AI Application Development",
        "seq": 4,
        "capstone": "AI-enabled backend service"
      }
    ]
  },
  {
    "id": "F04",
    "title": "Networking & Communication Fundamentals",
    "segment": "Foundation",
    "levelLabel": "Foundational",
    "modules": [
      "M01 IP addressing and network layers",
      "M02 TCP/UDP and DNS",
      "M03 HTTP, TLS and network diagnostics"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "IP addressing and network layers",
        "raw": "M01 IP addressing and network layers"
      },
      {
        "code": "M02",
        "title": "TCP/UDP and DNS",
        "raw": "M02 TCP/UDP and DNS"
      },
      {
        "code": "M03",
        "title": "HTTP, TLS and network diagnostics",
        "raw": "M03 HTTP, TLS and network diagnostics"
      }
    ],
    "project": "Diagnose a client-server connection; prerequisite bridge.",
    "origin": "New proposal",
    "estimatedWeeks": 3,
    "duration": "About 3 weeks, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T02",
      "T03",
      "T04",
      "T05",
      "T06"
    ],
    "pathwayIds": [
      "P02",
      "P03",
      "P04",
      "P05",
      "P06",
      "P07",
      "P08",
      "P09",
      "P10",
      "P11",
      "P15",
      "P16",
      "P17",
      "P18"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P02",
        "pathwayName": "Computer Vision Engineering",
        "seq": 5,
        "capstone": "PPE or object detection video system"
      },
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P03",
        "pathwayName": "Generative AI & Intelligent Agents",
        "seq": 5,
        "capstone": "Document-grounded tool-enabled assistant"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P04",
        "pathwayName": "Intel Edge AI",
        "seq": 2,
        "capstone": "Optimised Intel inference pipeline"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P05",
        "pathwayName": "Qualcomm On-Device AI",
        "seq": 2,
        "capstone": "On-device vision application"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P06",
        "pathwayName": "High-Performance AI Systems",
        "seq": 5,
        "capstone": "Local inference service and benchmark"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P07",
        "pathwayName": "Edge Deployment & Orchestration",
        "seq": 2,
        "capstone": "Remote edge node fleet demo"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P08",
        "pathwayName": "Embedded Systems Engineering",
        "seq": 2,
        "capstone": "Connected automation controller"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P09",
        "pathwayName": "Industrial IoT Engineering",
        "seq": 3,
        "capstone": "Industrial telemetry and alarms"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 2,
        "capstone": "Sensor anomaly detection at the edge"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P11",
        "pathwayName": "Robotics Software Engineering",
        "seq": 4,
        "capstone": "ROS 2 robot integration"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P15",
        "pathwayName": "Intelligent Human–Machine Interfaces",
        "seq": 6,
        "capstone": "XR assistant with tool integration"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P16",
        "pathwayName": "Backend & AI Application Development",
        "seq": 2,
        "capstone": "AI-enabled backend service"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P17",
        "pathwayName": "Mobile Application Engineering",
        "seq": 3,
        "capstone": "Offline-capable Android app"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P18",
        "pathwayName": "Connected Worker Applications",
        "seq": 3,
        "capstone": "Connected worker mobile application"
      }
    ]
  },
  {
    "id": "F05",
    "title": "Mathematics for AI & Engineering",
    "segment": "Foundation",
    "levelLabel": "Foundational",
    "modules": [
      "M01 Vectors, matrices and transforms",
      "M02 Probability and descriptive statistics",
      "M03 Optimisation and error metrics"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Vectors, matrices and transforms",
        "raw": "M01 Vectors, matrices and transforms"
      },
      {
        "code": "M02",
        "title": "Probability and descriptive statistics",
        "raw": "M02 Probability and descriptive statistics"
      },
      {
        "code": "M03",
        "title": "Optimisation and error metrics",
        "raw": "M03 Optimisation and error metrics"
      }
    ],
    "project": "Notebook demonstrating vectors, probability and error metrics.",
    "origin": "New proposal",
    "estimatedWeeks": 3,
    "duration": "About 3 weeks, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T02",
      "T03",
      "T04",
      "T05",
      "T06"
    ],
    "pathwayIds": [
      "P01",
      "P02",
      "P03",
      "P04",
      "P05",
      "P06",
      "P10",
      "P11",
      "P12",
      "P13",
      "P15",
      "P16"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P01",
        "pathwayName": "Applied Machine Learning",
        "seq": 3,
        "capstone": "Predictive maintenance model"
      },
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P02",
        "pathwayName": "Computer Vision Engineering",
        "seq": 3,
        "capstone": "PPE or object detection video system"
      },
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P03",
        "pathwayName": "Generative AI & Intelligent Agents",
        "seq": 3,
        "capstone": "Document-grounded tool-enabled assistant"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P04",
        "pathwayName": "Intel Edge AI",
        "seq": 6,
        "capstone": "Optimised Intel inference pipeline"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P05",
        "pathwayName": "Qualcomm On-Device AI",
        "seq": 6,
        "capstone": "On-device vision application"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P06",
        "pathwayName": "High-Performance AI Systems",
        "seq": 3,
        "capstone": "Local inference service and benchmark"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 6,
        "capstone": "Sensor anomaly detection at the edge"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P11",
        "pathwayName": "Robotics Software Engineering",
        "seq": 3,
        "capstone": "ROS 2 robot integration"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P12",
        "pathwayName": "Autonomous Robotics",
        "seq": 3,
        "capstone": "Autonomous navigation in simulation"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P13",
        "pathwayName": "Intelligent Robotic Perception",
        "seq": 3,
        "capstone": "Sensor-fusion perception prototype"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P15",
        "pathwayName": "Intelligent Human–Machine Interfaces",
        "seq": 4,
        "capstone": "XR assistant with tool integration"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P16",
        "pathwayName": "Backend & AI Application Development",
        "seq": 6,
        "capstone": "AI-enabled backend service"
      }
    ]
  },
  {
    "id": "F06",
    "title": "Embedded Systems Fundamentals",
    "segment": "Foundation",
    "levelLabel": "Foundational",
    "modules": [
      "M01 Arduino, Electronics & Timing",
      "M02 Sensors & Automation",
      "M03 Communication Buses"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Arduino, Electronics & Timing",
        "raw": "M01 Arduino, Electronics & Timing"
      },
      {
        "code": "M02",
        "title": "Sensors & Automation",
        "raw": "M02 Sensors & Automation"
      },
      {
        "code": "M03",
        "title": "Communication Buses",
        "raw": "M03 Communication Buses"
      }
    ],
    "project": "Sensor interface on a microcontroller; include low-voltage lab safety.",
    "origin": "Restructured original",
    "estimatedWeeks": 3,
    "duration": "About 3 weeks, 1–2 hours a day",
    "trackIds": [
      "T03"
    ],
    "pathwayIds": [
      "P08",
      "P09",
      "P10"
    ],
    "placements": [
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P08",
        "pathwayName": "Embedded Systems Engineering",
        "seq": 1,
        "capstone": "Connected automation controller"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P09",
        "pathwayName": "Industrial IoT Engineering",
        "seq": 1,
        "capstone": "Industrial telemetry and alarms"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 9,
        "capstone": "Sensor anomaly detection at the edge"
      }
    ]
  },
  {
    "id": "F07",
    "title": "Machine Learning Fundamentals",
    "segment": "Foundation",
    "levelLabel": "Foundational",
    "modules": [
      "M01 AI & ML Introduction",
      "M02 Data Preparation",
      "M03 Supervised Learning",
      "M04 Unsupervised Learning"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "AI & ML Introduction",
        "raw": "M01 AI & ML Introduction"
      },
      {
        "code": "M02",
        "title": "Data Preparation",
        "raw": "M02 Data Preparation"
      },
      {
        "code": "M03",
        "title": "Supervised Learning",
        "raw": "M03 Supervised Learning"
      },
      {
        "code": "M04",
        "title": "Unsupervised Learning",
        "raw": "M04 Unsupervised Learning"
      }
    ],
    "project": "Train and compare baseline models.",
    "origin": "Restructured original",
    "estimatedWeeks": 4,
    "duration": "About 4 weeks, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T02",
      "T03",
      "T04",
      "T05",
      "T06"
    ],
    "pathwayIds": [
      "P01",
      "P02",
      "P03",
      "P04",
      "P05",
      "P06",
      "P10",
      "P12",
      "P13",
      "P15",
      "P16"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P01",
        "pathwayName": "Applied Machine Learning",
        "seq": 4,
        "capstone": "Predictive maintenance model"
      },
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P02",
        "pathwayName": "Computer Vision Engineering",
        "seq": 4,
        "capstone": "PPE or object detection video system"
      },
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P03",
        "pathwayName": "Generative AI & Intelligent Agents",
        "seq": 4,
        "capstone": "Document-grounded tool-enabled assistant"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P04",
        "pathwayName": "Intel Edge AI",
        "seq": 7,
        "capstone": "Optimised Intel inference pipeline"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P05",
        "pathwayName": "Qualcomm On-Device AI",
        "seq": 7,
        "capstone": "On-device vision application"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P06",
        "pathwayName": "High-Performance AI Systems",
        "seq": 4,
        "capstone": "Local inference service and benchmark"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 7,
        "capstone": "Sensor anomaly detection at the edge"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P12",
        "pathwayName": "Autonomous Robotics",
        "seq": 5,
        "capstone": "Autonomous navigation in simulation"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P13",
        "pathwayName": "Intelligent Robotic Perception",
        "seq": 5,
        "capstone": "Sensor-fusion perception prototype"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P15",
        "pathwayName": "Intelligent Human–Machine Interfaces",
        "seq": 5,
        "capstone": "XR assistant with tool integration"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P16",
        "pathwayName": "Backend & AI Application Development",
        "seq": 7,
        "capstone": "AI-enabled backend service"
      }
    ]
  },
  {
    "id": "F08",
    "title": "Software Engineering Fundamentals",
    "segment": "Foundation",
    "levelLabel": "Foundational",
    "modules": [
      "M01 Git and collaborative workflows",
      "M02 Software structure and code review",
      "M03 Testing, debugging and documentation"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Git and collaborative workflows",
        "raw": "M01 Git and collaborative workflows"
      },
      {
        "code": "M02",
        "title": "Software structure and code review",
        "raw": "M02 Software structure and code review"
      },
      {
        "code": "M03",
        "title": "Testing, debugging and documentation",
        "raw": "M03 Testing, debugging and documentation"
      }
    ],
    "project": "Version-controlled tested repository; shared professional practice.",
    "origin": "New proposal",
    "estimatedWeeks": 3,
    "duration": "About 3 weeks, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T02",
      "T03",
      "T04",
      "T05",
      "T06"
    ],
    "pathwayIds": [
      "P01",
      "P02",
      "P03",
      "P04",
      "P05",
      "P06",
      "P07",
      "P09",
      "P10",
      "P11",
      "P14",
      "P15",
      "P16",
      "P17",
      "P18"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P01",
        "pathwayName": "Applied Machine Learning",
        "seq": 5,
        "capstone": "Predictive maintenance model"
      },
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P02",
        "pathwayName": "Computer Vision Engineering",
        "seq": 7,
        "capstone": "PPE or object detection video system"
      },
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P03",
        "pathwayName": "Generative AI & Intelligent Agents",
        "seq": 6,
        "capstone": "Document-grounded tool-enabled assistant"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P04",
        "pathwayName": "Intel Edge AI",
        "seq": 8,
        "capstone": "Optimised Intel inference pipeline"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P05",
        "pathwayName": "Qualcomm On-Device AI",
        "seq": 8,
        "capstone": "On-device vision application"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P06",
        "pathwayName": "High-Performance AI Systems",
        "seq": 6,
        "capstone": "Local inference service and benchmark"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P07",
        "pathwayName": "Edge Deployment & Orchestration",
        "seq": 5,
        "capstone": "Remote edge node fleet demo"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P09",
        "pathwayName": "Industrial IoT Engineering",
        "seq": 4,
        "capstone": "Industrial telemetry and alarms"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 8,
        "capstone": "Sensor anomaly detection at the edge"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P11",
        "pathwayName": "Robotics Software Engineering",
        "seq": 5,
        "capstone": "ROS 2 robot integration"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P14",
        "pathwayName": "XR Application Engineering",
        "seq": 2,
        "capstone": "Industrial AR guidance application"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P15",
        "pathwayName": "Intelligent Human–Machine Interfaces",
        "seq": 2,
        "capstone": "XR assistant with tool integration"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P16",
        "pathwayName": "Backend & AI Application Development",
        "seq": 3,
        "capstone": "AI-enabled backend service"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P17",
        "pathwayName": "Mobile Application Engineering",
        "seq": 2,
        "capstone": "Offline-capable Android app"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P18",
        "pathwayName": "Connected Worker Applications",
        "seq": 2,
        "capstone": "Connected worker mobile application"
      }
    ]
  },
  {
    "id": "F09",
    "title": "Edge Computing Fundamentals",
    "segment": "Foundation",
    "levelLabel": "Foundational",
    "modules": [
      "M01 Foundations & Edge AI",
      "M02 Edge Computing & Hardware"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Foundations & Edge AI",
        "raw": "M01 Foundations & Edge AI"
      },
      {
        "code": "M02",
        "title": "Edge Computing & Hardware",
        "raw": "M02 Edge Computing & Hardware"
      }
    ],
    "project": "Compare compute platforms for a given workload.",
    "origin": "Restructured original",
    "estimatedWeeks": 2,
    "duration": "About 2 weeks, 1–2 hours a day",
    "trackIds": [
      "T02",
      "T03"
    ],
    "pathwayIds": [
      "P04",
      "P05",
      "P07",
      "P10"
    ],
    "placements": [
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P04",
        "pathwayName": "Intel Edge AI",
        "seq": 3,
        "capstone": "Optimised Intel inference pipeline"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P05",
        "pathwayName": "Qualcomm On-Device AI",
        "seq": 3,
        "capstone": "On-device vision application"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P07",
        "pathwayName": "Edge Deployment & Orchestration",
        "seq": 3,
        "capstone": "Remote edge node fleet demo"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 3,
        "capstone": "Sensor anomaly detection at the edge"
      }
    ]
  },
  {
    "id": "E01",
    "title": "Backend Development & IoT Communication",
    "segment": "Enrichment",
    "levelLabel": "Intermediate",
    "modules": [
      "M01 Web Applications",
      "M02 IoT Messaging with MQTT"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Web Applications",
        "raw": "M01 Web Applications"
      },
      {
        "code": "M02",
        "title": "IoT Messaging with MQTT",
        "raw": "M02 IoT Messaging with MQTT"
      }
    ],
    "project": "REST service and secured MQTT messaging.",
    "origin": "Restructured original",
    "estimatedWeeks": 2,
    "duration": "About 2 weeks, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T02",
      "T03",
      "T05",
      "T06"
    ],
    "pathwayIds": [
      "P03",
      "P06",
      "P07",
      "P09",
      "P10",
      "P15",
      "P16",
      "P17",
      "P18"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P03",
        "pathwayName": "Generative AI & Intelligent Agents",
        "seq": 10,
        "capstone": "Document-grounded tool-enabled assistant"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P06",
        "pathwayName": "High-Performance AI Systems",
        "seq": 9,
        "capstone": "Local inference service and benchmark"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P07",
        "pathwayName": "Edge Deployment & Orchestration",
        "seq": 7,
        "capstone": "Remote edge node fleet demo"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P09",
        "pathwayName": "Industrial IoT Engineering",
        "seq": 7,
        "capstone": "Industrial telemetry and alarms"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 13,
        "capstone": "Sensor anomaly detection at the edge"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P15",
        "pathwayName": "Intelligent Human–Machine Interfaces",
        "seq": 11,
        "capstone": "XR assistant with tool integration"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P16",
        "pathwayName": "Backend & AI Application Development",
        "seq": 8,
        "capstone": "AI-enabled backend service"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P17",
        "pathwayName": "Mobile Application Engineering",
        "seq": 5,
        "capstone": "Offline-capable Android app"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P18",
        "pathwayName": "Connected Worker Applications",
        "seq": 5,
        "capstone": "Connected worker mobile application"
      }
    ]
  },
  {
    "id": "E02",
    "title": "Applied Machine Learning",
    "segment": "Enrichment",
    "levelLabel": "Intermediate",
    "modules": [
      "M01 Evaluation & Model Selection",
      "M02 Reinforcement Learning Basics",
      "M03 Responsible AI",
      "M04 Mini Project"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Evaluation & Model Selection",
        "raw": "M01 Evaluation & Model Selection"
      },
      {
        "code": "M02",
        "title": "Reinforcement Learning Basics",
        "raw": "M02 Reinforcement Learning Basics"
      },
      {
        "code": "M03",
        "title": "Responsible AI",
        "raw": "M03 Responsible AI"
      },
      {
        "code": "M04",
        "title": "Mini Project",
        "raw": "M04 Mini Project"
      }
    ],
    "project": "Evaluated ML model with responsible AI report.",
    "origin": "Restructured original",
    "estimatedWeeks": 4,
    "duration": "About 4 weeks, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T03"
    ],
    "pathwayIds": [
      "P01",
      "P10"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P01",
        "pathwayName": "Applied Machine Learning",
        "seq": 6,
        "capstone": "Predictive maintenance model"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 15,
        "capstone": "Sensor anomaly detection at the edge"
      }
    ]
  },
  {
    "id": "E03",
    "title": "Deep Learning Fundamentals",
    "segment": "Enrichment",
    "levelLabel": "Intermediate",
    "modules": [
      "M01 Neural Networks & PyTorch",
      "M02 Frameworks & Model Export",
      "M03 Generative Models"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Neural Networks & PyTorch",
        "raw": "M01 Neural Networks & PyTorch"
      },
      {
        "code": "M02",
        "title": "Frameworks & Model Export",
        "raw": "M02 Frameworks & Model Export"
      },
      {
        "code": "M03",
        "title": "Generative Models",
        "raw": "M03 Generative Models"
      }
    ],
    "project": "Train a neural network and export a model.",
    "origin": "Restructured original",
    "estimatedWeeks": 3,
    "duration": "About 3 weeks, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T02",
      "T03",
      "T04",
      "T05",
      "T06"
    ],
    "pathwayIds": [
      "P02",
      "P03",
      "P04",
      "P05",
      "P06",
      "P10",
      "P12",
      "P13",
      "P15",
      "P16"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P02",
        "pathwayName": "Computer Vision Engineering",
        "seq": 8,
        "capstone": "PPE or object detection video system"
      },
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P03",
        "pathwayName": "Generative AI & Intelligent Agents",
        "seq": 8,
        "capstone": "Document-grounded tool-enabled assistant"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P04",
        "pathwayName": "Intel Edge AI",
        "seq": 9,
        "capstone": "Optimised Intel inference pipeline"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P05",
        "pathwayName": "Qualcomm On-Device AI",
        "seq": 9,
        "capstone": "On-device vision application"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P06",
        "pathwayName": "High-Performance AI Systems",
        "seq": 8,
        "capstone": "Local inference service and benchmark"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 10,
        "capstone": "Sensor anomaly detection at the edge"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P12",
        "pathwayName": "Autonomous Robotics",
        "seq": 7,
        "capstone": "Autonomous navigation in simulation"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P13",
        "pathwayName": "Intelligent Robotic Perception",
        "seq": 7,
        "capstone": "Sensor-fusion perception prototype"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P15",
        "pathwayName": "Intelligent Human–Machine Interfaces",
        "seq": 9,
        "capstone": "XR assistant with tool integration"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P16",
        "pathwayName": "Backend & AI Application Development",
        "seq": 10,
        "capstone": "AI-enabled backend service"
      }
    ]
  },
  {
    "id": "E04",
    "title": "Computer Vision",
    "segment": "Enrichment",
    "levelLabel": "Intermediate",
    "modules": [
      "M01 Computer Vision"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Computer Vision",
        "raw": "M01 Computer Vision"
      }
    ],
    "project": "Train and evaluate a PPE detector.",
    "origin": "Restructured original",
    "estimatedWeeks": 2,
    "duration": "About 2 weeks, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T04"
    ],
    "pathwayIds": [
      "P02",
      "P12",
      "P13"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P02",
        "pathwayName": "Computer Vision Engineering",
        "seq": 9,
        "capstone": "PPE or object detection video system"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P12",
        "pathwayName": "Autonomous Robotics",
        "seq": 8,
        "capstone": "Autonomous navigation in simulation"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P13",
        "pathwayName": "Intelligent Robotic Perception",
        "seq": 8,
        "capstone": "Sensor-fusion perception prototype"
      }
    ]
  },
  {
    "id": "E05",
    "title": "NLP & Generative AI",
    "segment": "Enrichment",
    "levelLabel": "Intermediate",
    "modules": [
      "M01 NLP & Transformers",
      "M02 LLM API Integration",
      "M03 RAG & AI Agents"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "NLP & Transformers",
        "raw": "M01 NLP & Transformers"
      },
      {
        "code": "M02",
        "title": "LLM API Integration",
        "raw": "M02 LLM API Integration"
      },
      {
        "code": "M03",
        "title": "RAG & AI Agents",
        "raw": "M03 RAG & AI Agents"
      }
    ],
    "project": "Build a document assistant with retrieval and evaluation.",
    "origin": "Restructured original",
    "estimatedWeeks": 3,
    "duration": "About 3 weeks, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T05",
      "T06"
    ],
    "pathwayIds": [
      "P03",
      "P15",
      "P16"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P03",
        "pathwayName": "Generative AI & Intelligent Agents",
        "seq": 9,
        "capstone": "Document-grounded tool-enabled assistant"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P15",
        "pathwayName": "Intelligent Human–Machine Interfaces",
        "seq": 10,
        "capstone": "XR assistant with tool integration"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P16",
        "pathwayName": "Backend & AI Application Development",
        "seq": 11,
        "capstone": "AI-enabled backend service"
      }
    ]
  },
  {
    "id": "E06",
    "title": "Containerisation & Application Deployment",
    "segment": "Enrichment",
    "levelLabel": "Intermediate",
    "modules": [
      "M01 Images and containers",
      "M02 Networking, volumes and Compose",
      "M03 Registries, deployment and logs"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Images and containers",
        "raw": "M01 Images and containers"
      },
      {
        "code": "M02",
        "title": "Networking, volumes and Compose",
        "raw": "M02 Networking, volumes and Compose"
      },
      {
        "code": "M03",
        "title": "Registries, deployment and logs",
        "raw": "M03 Registries, deployment and logs"
      }
    ],
    "project": "Package and deploy a tested service; bridge to edge orchestration.",
    "origin": "New proposal",
    "estimatedWeeks": 3,
    "duration": "About 3 weeks, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T02",
      "T03",
      "T04",
      "T05",
      "T06"
    ],
    "pathwayIds": [
      "P02",
      "P03",
      "P04",
      "P05",
      "P06",
      "P07",
      "P09",
      "P10",
      "P11",
      "P15",
      "P16"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P02",
        "pathwayName": "Computer Vision Engineering",
        "seq": 11,
        "capstone": "PPE or object detection video system"
      },
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P03",
        "pathwayName": "Generative AI & Intelligent Agents",
        "seq": 11,
        "capstone": "Document-grounded tool-enabled assistant"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P04",
        "pathwayName": "Intel Edge AI",
        "seq": 10,
        "capstone": "Optimised Intel inference pipeline"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P05",
        "pathwayName": "Qualcomm On-Device AI",
        "seq": 10,
        "capstone": "On-device vision application"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P06",
        "pathwayName": "High-Performance AI Systems",
        "seq": 10,
        "capstone": "Local inference service and benchmark"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P07",
        "pathwayName": "Edge Deployment & Orchestration",
        "seq": 6,
        "capstone": "Remote edge node fleet demo"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P09",
        "pathwayName": "Industrial IoT Engineering",
        "seq": 9,
        "capstone": "Industrial telemetry and alarms"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 11,
        "capstone": "Sensor anomaly detection at the edge"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P11",
        "pathwayName": "Robotics Software Engineering",
        "seq": 7,
        "capstone": "ROS 2 robot integration"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P15",
        "pathwayName": "Intelligent Human–Machine Interfaces",
        "seq": 12,
        "capstone": "XR assistant with tool integration"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P16",
        "pathwayName": "Backend & AI Application Development",
        "seq": 9,
        "capstone": "AI-enabled backend service"
      }
    ]
  },
  {
    "id": "E07",
    "title": "Applied Embedded Systems & Automation",
    "segment": "Enrichment",
    "levelLabel": "Intermediate",
    "modules": [
      "M01 Robotics",
      "M02 IoT & Smart Systems",
      "M03 Final Project"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Robotics",
        "raw": "M01 Robotics"
      },
      {
        "code": "M02",
        "title": "IoT & Smart Systems",
        "raw": "M02 IoT & Smart Systems"
      },
      {
        "code": "M03",
        "title": "Final Project",
        "raw": "M03 Final Project"
      }
    ],
    "project": "Build a connected low-voltage automation prototype.",
    "origin": "Restructured original",
    "estimatedWeeks": 3,
    "duration": "About 3 weeks, 1–2 hours a day",
    "trackIds": [
      "T03"
    ],
    "pathwayIds": [
      "P08"
    ],
    "placements": [
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P08",
        "pathwayName": "Embedded Systems Engineering",
        "seq": 3,
        "capstone": "Connected automation controller"
      }
    ]
  },
  {
    "id": "E08",
    "title": "Industrial Sensors & Instrumentation",
    "segment": "Enrichment",
    "levelLabel": "Intermediate",
    "modules": [
      "M01 Industrial Sensors",
      "M02 Calibration & Selection"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Industrial Sensors",
        "raw": "M01 Industrial Sensors"
      },
      {
        "code": "M02",
        "title": "Calibration & Selection",
        "raw": "M02 Calibration & Selection"
      }
    ],
    "project": "Sensor selection and calibration study.",
    "origin": "Restructured original",
    "estimatedWeeks": 2,
    "duration": "About 2 weeks, 1–2 hours a day",
    "trackIds": [
      "T03"
    ],
    "pathwayIds": [
      "P09",
      "P10"
    ],
    "placements": [
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P09",
        "pathwayName": "Industrial IoT Engineering",
        "seq": 6,
        "capstone": "Industrial telemetry and alarms"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 12,
        "capstone": "Sensor anomaly detection at the edge"
      }
    ]
  },
  {
    "id": "E09",
    "title": "Industrial IoT & Data Integration",
    "segment": "Enrichment",
    "levelLabel": "Intermediate",
    "modules": [
      "M01 Industrial Protocols",
      "M02 IIoT Data Flow & Visualisation"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Industrial Protocols",
        "raw": "M01 Industrial Protocols"
      },
      {
        "code": "M02",
        "title": "IIoT Data Flow & Visualisation",
        "raw": "M02 IIoT Data Flow & Visualisation"
      }
    ],
    "project": "Modbus/MQTT telemetry dashboard.",
    "origin": "Restructured original",
    "estimatedWeeks": 2,
    "duration": "About 2 weeks, 1–2 hours a day",
    "trackIds": [
      "T03"
    ],
    "pathwayIds": [
      "P09",
      "P10"
    ],
    "placements": [
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P09",
        "pathwayName": "Industrial IoT Engineering",
        "seq": 8,
        "capstone": "Industrial telemetry and alarms"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 14,
        "capstone": "Sensor anomaly detection at the edge"
      }
    ]
  },
  {
    "id": "E10",
    "title": "IP Camera & Video Systems Integration",
    "segment": "Enrichment",
    "levelLabel": "Intermediate",
    "modules": [
      "M01 ONVIF & Python Setup",
      "M02 Understanding ONVIF",
      "M03 Discovery & Management",
      "M04 Media & Streaming"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "ONVIF & Python Setup",
        "raw": "M01 ONVIF & Python Setup"
      },
      {
        "code": "M02",
        "title": "Understanding ONVIF",
        "raw": "M02 Understanding ONVIF"
      },
      {
        "code": "M03",
        "title": "Discovery & Management",
        "raw": "M03 Discovery & Management"
      },
      {
        "code": "M04",
        "title": "Media & Streaming",
        "raw": "M04 Media & Streaming"
      }
    ],
    "project": "Camera discovery and live-stream viewer.",
    "origin": "Restructured original",
    "estimatedWeeks": 4,
    "duration": "About 4 weeks, 1–2 hours a day",
    "trackIds": [
      "T01"
    ],
    "pathwayIds": [
      "P02"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P02",
        "pathwayName": "Computer Vision Engineering",
        "seq": 10,
        "capstone": "PPE or object detection video system"
      }
    ]
  },
  {
    "id": "E11",
    "title": "Robotics & ROS Fundamentals",
    "segment": "Enrichment",
    "levelLabel": "Intermediate",
    "modules": [
      "M01 Physical AI, Sensors & ROS 2"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Physical AI, Sensors & ROS 2",
        "raw": "M01 Physical AI, Sensors & ROS 2"
      }
    ],
    "project": "ROS 2 simulated robot with sensor topics.",
    "origin": "Restructured original",
    "estimatedWeeks": 2,
    "duration": "About 2 weeks, 1–2 hours a day",
    "trackIds": [
      "T04"
    ],
    "pathwayIds": [
      "P11",
      "P12",
      "P13"
    ],
    "placements": [
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P11",
        "pathwayName": "Robotics Software Engineering",
        "seq": 6,
        "capstone": "ROS 2 robot integration"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P12",
        "pathwayName": "Autonomous Robotics",
        "seq": 6,
        "capstone": "Autonomous navigation in simulation"
      },
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P13",
        "pathwayName": "Intelligent Robotic Perception",
        "seq": 6,
        "capstone": "Sensor-fusion perception prototype"
      }
    ]
  },
  {
    "id": "E12",
    "title": "XR Development Fundamentals",
    "segment": "Enrichment",
    "levelLabel": "Intermediate",
    "modules": [
      "M01 XR Foundations & Unity",
      "M02 Tracking & Interaction",
      "M03 Rendering & Performance"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "XR Foundations & Unity",
        "raw": "M01 XR Foundations & Unity"
      },
      {
        "code": "M02",
        "title": "Tracking & Interaction",
        "raw": "M02 Tracking & Interaction"
      },
      {
        "code": "M03",
        "title": "Rendering & Performance",
        "raw": "M03 Rendering & Performance"
      }
    ],
    "project": "Interactive anchored AR scene.",
    "origin": "Restructured original",
    "estimatedWeeks": 3,
    "duration": "About 3 weeks, 1–2 hours a day",
    "trackIds": [
      "T05"
    ],
    "pathwayIds": [
      "P14",
      "P15"
    ],
    "placements": [
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P14",
        "pathwayName": "XR Application Engineering",
        "seq": 3,
        "capstone": "Industrial AR guidance application"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P15",
        "pathwayName": "Intelligent Human–Machine Interfaces",
        "seq": 8,
        "capstone": "XR assistant with tool integration"
      }
    ]
  },
  {
    "id": "E13",
    "title": "Android Application Development",
    "segment": "Enrichment",
    "levelLabel": "Intermediate",
    "modules": [
      "M01 Android Studio & Kotlin",
      "M02 App Architecture & UI"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Android Studio & Kotlin",
        "raw": "M01 Android Studio & Kotlin"
      },
      {
        "code": "M02",
        "title": "App Architecture & UI",
        "raw": "M02 App Architecture & UI"
      }
    ],
    "project": "Android application with tested UI.",
    "origin": "Restructured original",
    "estimatedWeeks": 2,
    "duration": "About 2 weeks, 1–2 hours a day",
    "trackIds": [
      "T06"
    ],
    "pathwayIds": [
      "P17",
      "P18"
    ],
    "placements": [
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P17",
        "pathwayName": "Mobile Application Engineering",
        "seq": 4,
        "capstone": "Offline-capable Android app"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P18",
        "pathwayName": "Connected Worker Applications",
        "seq": 4,
        "capstone": "Connected worker mobile application"
      }
    ]
  },
  {
    "id": "S01",
    "title": "Edge AI Engineering",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Hardware & Optimisation",
      "M02 Edge AI Deployment",
      "M03 Data Management",
      "M04 Security & Privacy",
      "M05 Applications & Capstone",
      "M06 Edge AI & Computer Vision",
      "M07 Industrial Edge AI Integration"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Hardware & Optimisation",
        "raw": "M01 Hardware & Optimisation"
      },
      {
        "code": "M02",
        "title": "Edge AI Deployment",
        "raw": "M02 Edge AI Deployment"
      },
      {
        "code": "M03",
        "title": "Data Management",
        "raw": "M03 Data Management"
      },
      {
        "code": "M04",
        "title": "Security & Privacy",
        "raw": "M04 Security & Privacy"
      },
      {
        "code": "M05",
        "title": "Applications & Capstone",
        "raw": "M05 Applications & Capstone"
      },
      {
        "code": "M06",
        "title": "Edge AI & Computer Vision",
        "raw": "M06 Edge AI & Computer Vision"
      },
      {
        "code": "M07",
        "title": "Industrial Edge AI Integration",
        "raw": "M07 Industrial Edge AI Integration"
      }
    ],
    "project": "Deploy and benchmark an edge AI pipeline.",
    "origin": "Restructured original",
    "estimatedWeeks": 6,
    "duration": "About 6 weeks, 1–2 hours a day",
    "trackIds": [
      "T02",
      "T03"
    ],
    "pathwayIds": [
      "P04",
      "P05",
      "P10"
    ],
    "placements": [
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P04",
        "pathwayName": "Intel Edge AI",
        "seq": 11,
        "capstone": "Optimised Intel inference pipeline"
      },
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P05",
        "pathwayName": "Qualcomm On-Device AI",
        "seq": 11,
        "capstone": "On-device vision application"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 16,
        "capstone": "Sensor anomaly detection at the edge"
      }
    ]
  },
  {
    "id": "S02",
    "title": "AI Inference with OpenVINO",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Introduction & Model Basics",
      "M02 Model Conversion (OVC) & Runtime"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Introduction & Model Basics",
        "raw": "M01 Introduction & Model Basics"
      },
      {
        "code": "M02",
        "title": "Model Conversion (OVC) & Runtime",
        "raw": "M02 Model Conversion (OVC) & Runtime"
      }
    ],
    "project": "Convert and execute a model with OpenVINO.",
    "origin": "Restructured original",
    "estimatedWeeks": 3,
    "duration": "About 3 weeks, 1–2 hours a day",
    "trackIds": [
      "T02"
    ],
    "pathwayIds": [
      "P04"
    ],
    "placements": [
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P04",
        "pathwayName": "Intel Edge AI",
        "seq": 12,
        "capstone": "Optimised Intel inference pipeline"
      }
    ]
  },
  {
    "id": "S03",
    "title": "Advanced Inference Optimisation with OpenVINO",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Dynamic Shapes & Runtime Comparison",
      "M02 Precision Optimisation",
      "M03 Inference Optimisation",
      "M04 End-to-End Pipeline & GenAI"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Dynamic Shapes & Runtime Comparison",
        "raw": "M01 Dynamic Shapes & Runtime Comparison"
      },
      {
        "code": "M02",
        "title": "Precision Optimisation",
        "raw": "M02 Precision Optimisation"
      },
      {
        "code": "M03",
        "title": "Inference Optimisation",
        "raw": "M03 Inference Optimisation"
      },
      {
        "code": "M04",
        "title": "End-to-End Pipeline & GenAI",
        "raw": "M04 End-to-End Pipeline & GenAI"
      }
    ],
    "project": "Quantisation and throughput benchmark report.",
    "origin": "Restructured original",
    "estimatedWeeks": 4,
    "duration": "About 4 weeks, 1–2 hours a day",
    "trackIds": [
      "T02"
    ],
    "pathwayIds": [
      "P04"
    ],
    "placements": [
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P04",
        "pathwayName": "Intel Edge AI",
        "seq": 13,
        "capstone": "Optimised Intel inference pipeline"
      }
    ]
  },
  {
    "id": "S04",
    "title": "On-Device AI with Qualcomm AI Runtime",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Qualcomm AI Stack & Setup",
      "M02 Model Conversion",
      "M03 Quantisation & Precision",
      "M04 On-Device Execution",
      "M05 Profiling & Optimisation",
      "M06 Use Cases & Capstone"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Qualcomm AI Stack & Setup",
        "raw": "M01 Qualcomm AI Stack & Setup"
      },
      {
        "code": "M02",
        "title": "Model Conversion",
        "raw": "M02 Model Conversion"
      },
      {
        "code": "M03",
        "title": "Quantisation & Precision",
        "raw": "M03 Quantisation & Precision"
      },
      {
        "code": "M04",
        "title": "On-Device Execution",
        "raw": "M04 On-Device Execution"
      },
      {
        "code": "M05",
        "title": "Profiling & Optimisation",
        "raw": "M05 Profiling & Optimisation"
      },
      {
        "code": "M06",
        "title": "Use Cases & Capstone",
        "raw": "M06 Use Cases & Capstone"
      }
    ],
    "project": "Profile an on-device AI model across supported targets.",
    "origin": "Restructured original",
    "estimatedWeeks": 5,
    "duration": "About 5 weeks, 1–2 hours a day",
    "trackIds": [
      "T02"
    ],
    "pathwayIds": [
      "P05"
    ],
    "placements": [
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P05",
        "pathwayName": "Qualcomm On-Device AI",
        "seq": 12,
        "capstone": "On-device vision application"
      }
    ]
  },
  {
    "id": "S05",
    "title": "High-Performance AI with MAX",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Modular & MAX Fundamentals",
      "M02 Serving Models with MAX",
      "M03 Major Project"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Modular & MAX Fundamentals",
        "raw": "M01 Modular & MAX Fundamentals"
      },
      {
        "code": "M02",
        "title": "Serving Models with MAX",
        "raw": "M02 Serving Models with MAX"
      },
      {
        "code": "M03",
        "title": "Major Project",
        "raw": "M03 Major Project"
      }
    ],
    "project": "Serve a model through an API; validate target support.",
    "origin": "Restructured original",
    "estimatedWeeks": 4,
    "duration": "About 4 weeks, 1–2 hours a day",
    "trackIds": [
      "T02"
    ],
    "pathwayIds": [
      "P06"
    ],
    "placements": [
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P06",
        "pathwayName": "High-Performance AI Systems",
        "seq": 11,
        "capstone": "Local inference service and benchmark"
      }
    ]
  },
  {
    "id": "S06",
    "title": "Mojo Programming & Performance Engineering",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Mojo 1.0 Fundamentals",
      "M02 Performance & Portability"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Mojo 1.0 Fundamentals",
        "raw": "M01 Mojo 1.0 Fundamentals"
      },
      {
        "code": "M02",
        "title": "Performance & Portability",
        "raw": "M02 Performance & Portability"
      }
    ],
    "project": "Benchmark Mojo against a Python baseline.",
    "origin": "Restructured original",
    "estimatedWeeks": 3,
    "duration": "About 3 weeks, 1–2 hours a day",
    "trackIds": [
      "T02"
    ],
    "pathwayIds": [
      "P06"
    ],
    "placements": [
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P06",
        "pathwayName": "High-Performance AI Systems",
        "seq": 12,
        "capstone": "Local inference service and benchmark"
      }
    ]
  },
  {
    "id": "S07",
    "title": "Edge Deployment & Orchestration with ZEDEDA",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Edge Nodes & Containers Recap",
      "M02 Python Services & Compose",
      "M03 ZEDEDA Platform & Onboarding",
      "M04 Remote Deployment with ZEDEDA",
      "M05 AI Model at the Edge",
      "M06 End-to-End Mini Project"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Edge Nodes & Containers Recap",
        "raw": "M01 Edge Nodes & Containers Recap"
      },
      {
        "code": "M02",
        "title": "Python Services & Compose",
        "raw": "M02 Python Services & Compose"
      },
      {
        "code": "M03",
        "title": "ZEDEDA Platform & Onboarding",
        "raw": "M03 ZEDEDA Platform & Onboarding"
      },
      {
        "code": "M04",
        "title": "Remote Deployment with ZEDEDA",
        "raw": "M04 Remote Deployment with ZEDEDA"
      },
      {
        "code": "M05",
        "title": "AI Model at the Edge",
        "raw": "M05 AI Model at the Edge"
      },
      {
        "code": "M06",
        "title": "End-to-End Mini Project",
        "raw": "M06 End-to-End Mini Project"
      }
    ],
    "project": "Remote deployment and update demonstration; sandbox needed.",
    "origin": "Restructured original",
    "estimatedWeeks": 5,
    "duration": "About 5 weeks, 1–2 hours a day",
    "trackIds": [
      "T02"
    ],
    "pathwayIds": [
      "P07"
    ],
    "placements": [
      {
        "trackId": "T02",
        "trackName": "Edge AI & High-Performance Computing",
        "pathwayId": "P07",
        "pathwayName": "Edge Deployment & Orchestration",
        "seq": 8,
        "capstone": "Remote edge node fleet demo"
      }
    ]
  },
  {
    "id": "S08",
    "title": "Autonomous Robotics & Physical AI",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Perception",
      "M02 State Estimation",
      "M03 Planning & Control",
      "M04 Learning for Physical Systems",
      "M05 Integration & Final Project"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Perception",
        "raw": "M01 Perception"
      },
      {
        "code": "M02",
        "title": "State Estimation",
        "raw": "M02 State Estimation"
      },
      {
        "code": "M03",
        "title": "Planning & Control",
        "raw": "M03 Planning & Control"
      },
      {
        "code": "M04",
        "title": "Learning for Physical Systems",
        "raw": "M04 Learning for Physical Systems"
      },
      {
        "code": "M05",
        "title": "Integration & Final Project",
        "raw": "M05 Integration & Final Project"
      }
    ],
    "project": "Simulated autonomous navigation with safety checks.",
    "origin": "Restructured original",
    "estimatedWeeks": 5,
    "duration": "About 5 weeks, 1–2 hours a day",
    "trackIds": [
      "T04"
    ],
    "pathwayIds": [
      "P12"
    ],
    "placements": [
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P12",
        "pathwayName": "Autonomous Robotics",
        "seq": 9,
        "capstone": "Autonomous navigation in simulation"
      }
    ]
  },
  {
    "id": "S09",
    "title": "Advanced XR Application Development",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Platform Tracking APIs & Passthrough",
      "M02 Spatial UI & Use Cases",
      "M03 Development & Delivery"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Platform Tracking APIs & Passthrough",
        "raw": "M01 Platform Tracking APIs & Passthrough"
      },
      {
        "code": "M02",
        "title": "Spatial UI & Use Cases",
        "raw": "M02 Spatial UI & Use Cases"
      },
      {
        "code": "M03",
        "title": "Development & Delivery",
        "raw": "M03 Development & Delivery"
      }
    ],
    "project": "Tested spatial interface with performance report.",
    "origin": "Restructured original",
    "estimatedWeeks": 4,
    "duration": "About 4 weeks, 1–2 hours a day",
    "trackIds": [
      "T05"
    ],
    "pathwayIds": [
      "P14",
      "P15"
    ],
    "placements": [
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P14",
        "pathwayName": "XR Application Engineering",
        "seq": 4,
        "capstone": "Industrial AR guidance application"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P15",
        "pathwayName": "Intelligent Human–Machine Interfaces",
        "seq": 13,
        "capstone": "XR assistant with tool integration"
      }
    ]
  },
  {
    "id": "S10",
    "title": "AI Tool Integration with MCP",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Introduction & Setup",
      "M02 Server Fundamentals",
      "M03 Resources, Prompts & Clients",
      "M04 Transports & Authorisation",
      "M05 External APIs",
      "M06 Final Project & Deployment"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Introduction & Setup",
        "raw": "M01 Introduction & Setup"
      },
      {
        "code": "M02",
        "title": "Server Fundamentals",
        "raw": "M02 Server Fundamentals"
      },
      {
        "code": "M03",
        "title": "Resources, Prompts & Clients",
        "raw": "M03 Resources, Prompts & Clients"
      },
      {
        "code": "M04",
        "title": "Transports & Authorisation",
        "raw": "M04 Transports & Authorisation"
      },
      {
        "code": "M05",
        "title": "External APIs",
        "raw": "M05 External APIs"
      },
      {
        "code": "M06",
        "title": "Final Project & Deployment",
        "raw": "M06 Final Project & Deployment"
      }
    ],
    "project": "Secure MCP tool server and client integration.",
    "origin": "Restructured original",
    "estimatedWeeks": 5,
    "duration": "About 5 weeks, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T05",
      "T06"
    ],
    "pathwayIds": [
      "P03",
      "P15",
      "P16"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P03",
        "pathwayName": "Generative AI & Intelligent Agents",
        "seq": 12,
        "capstone": "Document-grounded tool-enabled assistant"
      },
      {
        "trackId": "T05",
        "trackName": "Extended Reality & Human–Machine Interfaces",
        "pathwayId": "P15",
        "pathwayName": "Intelligent Human–Machine Interfaces",
        "seq": 14,
        "capstone": "XR assistant with tool integration"
      },
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P16",
        "pathwayName": "Backend & AI Application Development",
        "seq": 13,
        "capstone": "AI-enabled backend service"
      }
    ]
  },
  {
    "id": "S11",
    "title": "Connected Worker Application Development",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 SDK Integration",
      "M02 Mock Server & Testing",
      "M03 Authentication & Live Stream",
      "M04 Calling, Camera, Devices & AI",
      "M05 Capstone Integration"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "SDK Integration",
        "raw": "M01 SDK Integration"
      },
      {
        "code": "M02",
        "title": "Mock Server & Testing",
        "raw": "M02 Mock Server & Testing"
      },
      {
        "code": "M03",
        "title": "Authentication & Live Stream",
        "raw": "M03 Authentication & Live Stream"
      },
      {
        "code": "M04",
        "title": "Calling, Camera, Devices & AI",
        "raw": "M04 Calling, Camera, Devices & AI"
      },
      {
        "code": "M05",
        "title": "Capstone Integration",
        "raw": "M05 Capstone Integration"
      }
    ],
    "project": "Industrial Android application using iota-dm SDK.",
    "origin": "Restructured original",
    "estimatedWeeks": 5,
    "duration": "About 5 weeks, 1–2 hours a day",
    "trackIds": [
      "T06"
    ],
    "pathwayIds": [
      "P18"
    ],
    "placements": [
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P18",
        "pathwayName": "Connected Worker Applications",
        "seq": 6,
        "capstone": "Connected worker mobile application"
      }
    ]
  },
  {
    "id": "S12",
    "title": "Predictive Analytics & Anomaly Detection",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Time-series preparation and baselines",
      "M02 Unsupervised anomaly detection",
      "M03 Forecasting and evaluation",
      "M04 Alert integration"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Time-series preparation and baselines",
        "raw": "M01 Time-series preparation and baselines"
      },
      {
        "code": "M02",
        "title": "Unsupervised anomaly detection",
        "raw": "M02 Unsupervised anomaly detection"
      },
      {
        "code": "M03",
        "title": "Forecasting and evaluation",
        "raw": "M03 Forecasting and evaluation"
      },
      {
        "code": "M04",
        "title": "Alert integration",
        "raw": "M04 Alert integration"
      }
    ],
    "project": "Time-series anomaly detector with evaluation.",
    "origin": "New proposal",
    "estimatedWeeks": 4,
    "duration": "About 4 weeks, 1–2 hours a day",
    "trackIds": [
      "T01",
      "T03"
    ],
    "pathwayIds": [
      "P01",
      "P10"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P01",
        "pathwayName": "Applied Machine Learning",
        "seq": 7,
        "capstone": "Predictive maintenance model"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 18,
        "capstone": "Sensor anomaly detection at the edge"
      }
    ]
  },
  {
    "id": "S13",
    "title": "Production Computer Vision Systems",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Video ingest and preprocessing",
      "M02 Detection, tracking and event logic",
      "M03 Performance and reliability testing"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Video ingest and preprocessing",
        "raw": "M01 Video ingest and preprocessing"
      },
      {
        "code": "M02",
        "title": "Detection, tracking and event logic",
        "raw": "M02 Detection, tracking and event logic"
      },
      {
        "code": "M03",
        "title": "Performance and reliability testing",
        "raw": "M03 Performance and reliability testing"
      }
    ],
    "project": "Real-time video analytics pipeline with latency and accuracy report.",
    "origin": "New proposal",
    "estimatedWeeks": 4,
    "duration": "About 4 weeks, 1–2 hours a day",
    "trackIds": [
      "T01"
    ],
    "pathwayIds": [
      "P02"
    ],
    "placements": [
      {
        "trackId": "T01",
        "trackName": "Artificial Intelligence & Machine Learning",
        "pathwayId": "P02",
        "pathwayName": "Computer Vision Engineering",
        "seq": 12,
        "capstone": "PPE or object detection video system"
      }
    ]
  },
  {
    "id": "S14",
    "title": "Advanced Embedded & Industrial Automation",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Real-time firmware and scheduling",
      "M02 Actuator control and fault handling",
      "M03 Connectivity and system testing"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Real-time firmware and scheduling",
        "raw": "M01 Real-time firmware and scheduling"
      },
      {
        "code": "M02",
        "title": "Actuator control and fault handling",
        "raw": "M02 Actuator control and fault handling"
      },
      {
        "code": "M03",
        "title": "Connectivity and system testing",
        "raw": "M03 Connectivity and system testing"
      }
    ],
    "project": "Reliable sensor-actuator system with fault handling.",
    "origin": "New proposal",
    "estimatedWeeks": 4,
    "duration": "About 4 weeks, 1–2 hours a day",
    "trackIds": [
      "T03"
    ],
    "pathwayIds": [
      "P08"
    ],
    "placements": [
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P08",
        "pathwayName": "Embedded Systems Engineering",
        "seq": 4,
        "capstone": "Connected automation controller"
      }
    ]
  },
  {
    "id": "S15",
    "title": "Industrial IoT Solution Engineering",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Gateway and protocol integration",
      "M02 Telemetry storage and alarms",
      "M03 Authentication, resilience and acceptance tests"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Gateway and protocol integration",
        "raw": "M01 Gateway and protocol integration"
      },
      {
        "code": "M02",
        "title": "Telemetry storage and alarms",
        "raw": "M02 Telemetry storage and alarms"
      },
      {
        "code": "M03",
        "title": "Authentication, resilience and acceptance tests",
        "raw": "M03 Authentication, resilience and acceptance tests"
      }
    ],
    "project": "Integrated industrial telemetry with alarms and security.",
    "origin": "New proposal",
    "estimatedWeeks": 4,
    "duration": "About 4 weeks, 1–2 hours a day",
    "trackIds": [
      "T03"
    ],
    "pathwayIds": [
      "P09",
      "P10"
    ],
    "placements": [
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P09",
        "pathwayName": "Industrial IoT Engineering",
        "seq": 10,
        "capstone": "Industrial telemetry and alarms"
      },
      {
        "trackId": "T03",
        "trackName": "Industrial IoT & Embedded Systems",
        "pathwayId": "P10",
        "pathwayName": "Industrial Edge AI",
        "seq": 17,
        "capstone": "Sensor anomaly detection at the edge"
      }
    ]
  },
  {
    "id": "S16",
    "title": "Robotics Software Integration",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 ROS 2 packages, services and actions",
      "M02 Lifecycle and diagnostics",
      "M03 Launch, testing and integration"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "ROS 2 packages, services and actions",
        "raw": "M01 ROS 2 packages, services and actions"
      },
      {
        "code": "M02",
        "title": "Lifecycle and diagnostics",
        "raw": "M02 Lifecycle and diagnostics"
      },
      {
        "code": "M03",
        "title": "Launch, testing and integration",
        "raw": "M03 Launch, testing and integration"
      }
    ],
    "project": "ROS 2 package with lifecycle, diagnostics and integration tests.",
    "origin": "New proposal",
    "estimatedWeeks": 4,
    "duration": "About 4 weeks, 1–2 hours a day",
    "trackIds": [
      "T04"
    ],
    "pathwayIds": [
      "P11"
    ],
    "placements": [
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P11",
        "pathwayName": "Robotics Software Engineering",
        "seq": 8,
        "capstone": "ROS 2 robot integration"
      }
    ]
  },
  {
    "id": "S17",
    "title": "Robotic Perception & Sensor Fusion",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Camera/depth calibration and coordinates",
      "M02 Sensor fusion and state estimation",
      "M03 Perception validation and error analysis"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Camera/depth calibration and coordinates",
        "raw": "M01 Camera/depth calibration and coordinates"
      },
      {
        "code": "M02",
        "title": "Sensor fusion and state estimation",
        "raw": "M02 Sensor fusion and state estimation"
      },
      {
        "code": "M03",
        "title": "Perception validation and error analysis",
        "raw": "M03 Perception validation and error analysis"
      }
    ],
    "project": "Fuse simulated camera/depth and inertial data; measure error.",
    "origin": "New proposal",
    "estimatedWeeks": 4,
    "duration": "About 4 weeks, 1–2 hours a day",
    "trackIds": [
      "T04"
    ],
    "pathwayIds": [
      "P13"
    ],
    "placements": [
      {
        "trackId": "T04",
        "trackName": "Robotics & Physical AI",
        "pathwayId": "P13",
        "pathwayName": "Intelligent Robotic Perception",
        "seq": 9,
        "capstone": "Sensor-fusion perception prototype"
      }
    ]
  },
  {
    "id": "S18",
    "title": "Production Backend & API Engineering",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 API design and authentication",
      "M02 Persistence and asynchronous processing",
      "M03 Observability, tests and deployment"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "API design and authentication",
        "raw": "M01 API design and authentication"
      },
      {
        "code": "M02",
        "title": "Persistence and asynchronous processing",
        "raw": "M02 Persistence and asynchronous processing"
      },
      {
        "code": "M03",
        "title": "Observability, tests and deployment",
        "raw": "M03 Observability, tests and deployment"
      }
    ],
    "project": "Authenticated service with monitoring and integration tests.",
    "origin": "New proposal",
    "estimatedWeeks": 4,
    "duration": "About 4 weeks, 1–2 hours a day",
    "trackIds": [
      "T06"
    ],
    "pathwayIds": [
      "P16"
    ],
    "placements": [
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P16",
        "pathwayName": "Backend & AI Application Development",
        "seq": 12,
        "capstone": "AI-enabled backend service"
      }
    ]
  },
  {
    "id": "S19",
    "title": "Advanced Mobile Application Engineering",
    "segment": "Specialisation",
    "levelLabel": "Advanced",
    "modules": [
      "M01 Mobile architecture and state management",
      "M02 Offline storage and synchronisation",
      "M03 Secure connectivity, testing and release"
    ],
    "moduleItems": [
      {
        "code": "M01",
        "title": "Mobile architecture and state management",
        "raw": "M01 Mobile architecture and state management"
      },
      {
        "code": "M02",
        "title": "Offline storage and synchronisation",
        "raw": "M02 Offline storage and synchronisation"
      },
      {
        "code": "M03",
        "title": "Secure connectivity, testing and release",
        "raw": "M03 Secure connectivity, testing and release"
      }
    ],
    "project": "Offline-capable mobile app with secure API integration.",
    "origin": "New proposal",
    "estimatedWeeks": 4,
    "duration": "About 4 weeks, 1–2 hours a day",
    "trackIds": [
      "T06"
    ],
    "pathwayIds": [
      "P17"
    ],
    "placements": [
      {
        "trackId": "T06",
        "trackName": "Software & Intelligent Application Engineering",
        "pathwayId": "P17",
        "pathwayName": "Mobile Application Engineering",
        "seq": 6,
        "capstone": "Offline-capable Android app"
      }
    ]
  }
];

export const AUDIENCE_TABS = {
  enterprise: {
    title: 'Role-Based Workforce Enablement Across 6 Engineering Tracks',
    subtitle:
      'Upskill software, embedded, AI, and field engineering teams with targeted pathways mapped directly to industrial deployment stacks.',
    highlights: [
      'Custom cohorts aligned to specific tracks from Applied ML and Edge HPC to Industrial IoT and Connected Worker Apps',
      'Shared prerequisite courses eliminate skill gaps across cross-functional engineering teams',
      'Practical project milestones in every course: tested repositories, latency benchmarks, and integration reports',
      'Capstone deliverables including remote ZEDEDA fleet demos, ROS 2 packages, and MCP tool servers',
    ],
    cta: 'Request Team Cohort',
  },
  university: {
    title: 'Modular Curriculum Ready for Academic Tracks & Capstone Labs',
    subtitle:
      'Adopt individual courses or complete multi-stage pathways spanning 131 structured modules with clear weekly pacing and project deliverables.',
    highlights: [
      'Clear progression from shared prerequisites to domain labs and final-year capstone systems',
      'Reusable core courses let departments run multiple engineering tracks efficiently',
      'Covers industry toolchains: PyTorch, OpenVINO, Qualcomm AI Runtime, Mojo, ROS 2, ONVIF, Unity & Kotlin',
      'Structured module pacing supports semester planning, technical bootcamps, and student capstones',
    ],
    cta: 'Request Academic Access',
  },
};

export const FAQS = [
  {
    q: 'How do I read the short codes (T, P, F, E, S, M)?',
    a: 'Every item shows its full name first, followed by a short reference code: T = Track (subject area), P = Pathway (guided sequence), F = Foundation Course, E = Enrichment Course, S = Specialisation Course, and M = Module (individual learning unit).',
  },
  {
    q: 'How long does a course or pathway take to complete?',
    a: 'Each course displays an estimated study pace based on its modules and complexity—typically 1 to 6 weeks at 1–2 hours a day. Pathways combine multiple courses sequentially toward a final capstone.',
  },
  {
    q: 'Why do Foundation and Enrichment courses appear in multiple pathways?',
    a: 'Core skills—such as Python Programming Fundamentals (Course F01), Software Engineering Fundamentals (Course F08), or Containerisation & Application Deployment (Course E06)—serve as shared building blocks. You only complete each shared course once while unlocking multiple pathways.',
  },
  {
    q: 'What does every pathway conclude with?',
    a: 'Each of the 18 pathways ends with a concrete Pathway Capstone—ranging from a Predictive Maintenance Model (Pathway P01) and Optimised Intel Inference Pipeline (Pathway P04) to Autonomous Navigation in Simulation (Pathway P12) and a Connected Worker Mobile Application (Pathway P18).',
  },
];
