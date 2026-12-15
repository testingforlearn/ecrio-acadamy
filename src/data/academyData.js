// Auto-generated from the official TRACK -> PATHWAY -> COURSE -> MODULE curriculum sheet.

export const ECOSYSTEM_PARTNERS = [
  { name: 'Intel OpenVINO', tag: 'Edge Inference & Optimisation' },
  { name: 'Qualcomm AI Runtime', tag: 'On-Device NPU Stack' },
  { name: 'Modular MAX & Mojo', tag: 'High-Performance AI' },
  { name: 'ZEDEDA', tag: 'Edge Fleet Orchestration' },
  { name: 'ROS 2 & PyTorch', tag: 'Robotics & Deep Learning' },
  { name: 'MCP & Unity XR', tag: 'AI Tooling & Spatial UI' },
];

export const ACADEMY_STATS = [
  { value: '6', label: 'Engineering Tracks', detail: 'AI/ML, Edge HPC, IIoT, Robotics, XR & Software' },
  { value: '18', label: 'Specialised Pathways', detail: 'Prerequisite-aware sequences with capstones' },
  { value: '41', label: 'Modular Courses', detail: '9 Foundation • 13 Enrichment • 19 Specialisation' },
  { value: '131', label: 'Ordered Modules', detail: 'Hands-on deliverables & real-world projects' },
];

export const SEGMENT_LEVELS = [
  {
    id: 'Foundation',
    stage: 'Stage 01 • Foundation',
    level: 'Foundational Level',
    codeRange: 'F01 – F09',
    courseCount: 9,
    summary:
      'Builds prerequisite fluency in Python, data processing, mathematics for AI, Linux, networking, software engineering, edge computing, and embedded systems.',
    deliverables: 'CLI tools, sensor dataset cleaning, vector/probability notebooks, Git workflows & microcontroller labs.',
  },
  {
    id: 'Enrichment',
    stage: 'Stage 02 • Enrichment',
    level: 'Intermediate Level',
    codeRange: 'E01 – E13',
    courseCount: 13,
    summary:
      'Bridges core theory to applied domain engineering across deep learning, computer vision, NLP & GenAI, containers, IIoT protocols, ROS 2, XR, and Android.',
    deliverables: 'Evaluated ML/CV models, RAG assistants, Docker Compose services, MQTT/Modbus dashboards & Unity AR scenes.',
  },
  {
    id: 'Specialisation',
    stage: 'Stage 03 • Specialisation',
    level: 'Advanced Level',
    codeRange: 'S01 – S19',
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original"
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
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal"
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
        "project": "Train and compare baseline models.",
        "origin": "Restructured original"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "Evaluated ML model with responsible AI report.",
        "origin": "Restructured original"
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
        "project": "Time-series anomaly detector with evaluation.",
        "origin": "New proposal"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original"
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
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal"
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
        "project": "Train and compare baseline models.",
        "origin": "Restructured original"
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
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original"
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
        "project": "Train and evaluate a PPE detector.",
        "origin": "Restructured original"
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
        "project": "Camera discovery and live-stream viewer.",
        "origin": "Restructured original"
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
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal"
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
        "project": "Real-time video analytics pipeline with latency and accuracy report.",
        "origin": "New proposal"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original"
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
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal"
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
        "project": "Train and compare baseline models.",
        "origin": "Restructured original"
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
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original"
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
        "project": "Build a document assistant with retrieval and evaluation.",
        "origin": "Restructured original"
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
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original"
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
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal"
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
        "project": "Secure MCP tool server and client integration.",
        "origin": "Restructured original"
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
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Compare compute platforms for a given workload.",
        "origin": "Restructured original"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original"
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
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal"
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
        "project": "Train and compare baseline models.",
        "origin": "Restructured original"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original"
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
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal"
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
        "project": "Deploy and benchmark an edge AI pipeline.",
        "origin": "Restructured original"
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
        "project": "Convert and execute a model with OpenVINO.",
        "origin": "Restructured original"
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
        "project": "Quantisation and throughput benchmark report.",
        "origin": "Restructured original"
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
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Compare compute platforms for a given workload.",
        "origin": "Restructured original"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original"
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
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal"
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
        "project": "Train and compare baseline models.",
        "origin": "Restructured original"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original"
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
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal"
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
        "project": "Deploy and benchmark an edge AI pipeline.",
        "origin": "Restructured original"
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
        "project": "Profile an on-device AI model across supported targets.",
        "origin": "Restructured original"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original"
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
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal"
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
        "project": "Train and compare baseline models.",
        "origin": "Restructured original"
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
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original"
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
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original"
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
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal"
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
        "project": "Serve a model through an API; validate target support.",
        "origin": "Restructured original"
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
        "project": "Benchmark Mojo against a Python baseline.",
        "origin": "Restructured original"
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
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Compare compute platforms for a given workload.",
        "origin": "Restructured original"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal"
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
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original"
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
        "project": "Remote deployment and update demonstration; sandbox needed.",
        "origin": "Restructured original"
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
        "project": "Sensor interface on a microcontroller; include low-voltage lab safety.",
        "origin": "Restructured original"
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
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Build a connected low-voltage automation prototype.",
        "origin": "Restructured original"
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
        "project": "Reliable sensor-actuator system with fault handling.",
        "origin": "New proposal"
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
        "project": "Sensor interface on a microcontroller; include low-voltage lab safety.",
        "origin": "Restructured original"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Sensor selection and calibration study.",
        "origin": "Restructured original"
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
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original"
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
        "project": "Modbus/MQTT telemetry dashboard.",
        "origin": "Restructured original"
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
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal"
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
        "project": "Integrated industrial telemetry with alarms and security.",
        "origin": "New proposal"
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
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Compare compute platforms for a given workload.",
        "origin": "Restructured original"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original"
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
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal"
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
        "project": "Train and compare baseline models.",
        "origin": "Restructured original"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "Sensor interface on a microcontroller; include low-voltage lab safety.",
        "origin": "Restructured original"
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
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original"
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
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal"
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
        "project": "Sensor selection and calibration study.",
        "origin": "Restructured original"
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
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original"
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
        "project": "Modbus/MQTT telemetry dashboard.",
        "origin": "Restructured original"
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
        "project": "Evaluated ML model with responsible AI report.",
        "origin": "Restructured original"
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
        "project": "Deploy and benchmark an edge AI pipeline.",
        "origin": "Restructured original"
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
        "project": "Integrated industrial telemetry with alarms and security.",
        "origin": "New proposal"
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
        "project": "Time-series anomaly detector with evaluation.",
        "origin": "New proposal"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal"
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
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "ROS 2 simulated robot with sensor topics.",
        "origin": "Restructured original"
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
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal"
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
        "project": "ROS 2 package with lifecycle, diagnostics and integration tests.",
        "origin": "New proposal"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal"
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
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original"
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
        "project": "Train and compare baseline models.",
        "origin": "Restructured original"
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
        "project": "ROS 2 simulated robot with sensor topics.",
        "origin": "Restructured original"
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
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original"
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
        "project": "Train and evaluate a PPE detector.",
        "origin": "Restructured original"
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
        "project": "Simulated autonomous navigation with safety checks.",
        "origin": "Restructured original"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal"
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
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original"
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
        "project": "Train and compare baseline models.",
        "origin": "Restructured original"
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
        "project": "ROS 2 simulated robot with sensor topics.",
        "origin": "Restructured original"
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
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original"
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
        "project": "Train and evaluate a PPE detector.",
        "origin": "Restructured original"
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
        "project": "Fuse simulated camera/depth and inertial data; measure error.",
        "origin": "New proposal"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "Interactive anchored AR scene.",
        "origin": "Restructured original"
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
        "project": "Tested spatial interface with performance report.",
        "origin": "Restructured original"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original"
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
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal"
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
        "project": "Train and compare baseline models.",
        "origin": "Restructured original"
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
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Interactive anchored AR scene.",
        "origin": "Restructured original"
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
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original"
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
        "project": "Build a document assistant with retrieval and evaluation.",
        "origin": "Restructured original"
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
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original"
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
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal"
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
        "project": "Tested spatial interface with performance report.",
        "origin": "Restructured original"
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
        "project": "Secure MCP tool server and client integration.",
        "origin": "Restructured original"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "Shell-based system health report; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Clean and visualise a sensor dataset.",
        "origin": "Restructured original"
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
        "project": "Notebook demonstrating vectors, probability and error metrics.",
        "origin": "New proposal"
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
        "project": "Train and compare baseline models.",
        "origin": "Restructured original"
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
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original"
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
        "project": "Package and deploy a tested service; bridge to edge orchestration.",
        "origin": "New proposal"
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
        "project": "Train a neural network and export a model.",
        "origin": "Restructured original"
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
        "project": "Build a document assistant with retrieval and evaluation.",
        "origin": "Restructured original"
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
        "project": "Authenticated service with monitoring and integration tests.",
        "origin": "New proposal"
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
        "project": "Secure MCP tool server and client integration.",
        "origin": "Restructured original"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Android application with tested UI.",
        "origin": "Restructured original"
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
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original"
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
        "project": "Offline-capable mobile app with secure API integration.",
        "origin": "New proposal"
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
        "project": "Tested command-line application; focus on programming, not frameworks.",
        "origin": "Restructured original"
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
        "project": "Version-controlled tested repository; shared professional practice.",
        "origin": "New proposal"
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
        "project": "Diagnose a client-server connection; prerequisite bridge.",
        "origin": "New proposal"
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
        "project": "Android application with tested UI.",
        "origin": "Restructured original"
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
        "project": "REST service and secured MQTT messaging.",
        "origin": "Restructured original"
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
        "project": "Industrial Android application using iota-dm SDK.",
        "origin": "Restructured original"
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
    "project": "Tested command-line application; focus on programming, not frameworks.",
    "origin": "Restructured original",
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
    "project": "Clean and visualise a sensor dataset.",
    "origin": "Restructured original",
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
    "project": "Shell-based system health report; prerequisite bridge.",
    "origin": "New proposal",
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
    "project": "Diagnose a client-server connection; prerequisite bridge.",
    "origin": "New proposal",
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
    "project": "Notebook demonstrating vectors, probability and error metrics.",
    "origin": "New proposal",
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
    "project": "Sensor interface on a microcontroller; include low-voltage lab safety.",
    "origin": "Restructured original",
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
    "project": "Train and compare baseline models.",
    "origin": "Restructured original",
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
    "project": "Version-controlled tested repository; shared professional practice.",
    "origin": "New proposal",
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
    "project": "Compare compute platforms for a given workload.",
    "origin": "Restructured original",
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
    "project": "REST service and secured MQTT messaging.",
    "origin": "Restructured original",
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
    "project": "Evaluated ML model with responsible AI report.",
    "origin": "Restructured original",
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
    "project": "Train a neural network and export a model.",
    "origin": "Restructured original",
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
    "project": "Train and evaluate a PPE detector.",
    "origin": "Restructured original",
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
    "project": "Build a document assistant with retrieval and evaluation.",
    "origin": "Restructured original",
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
    "project": "Package and deploy a tested service; bridge to edge orchestration.",
    "origin": "New proposal",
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
    "project": "Build a connected low-voltage automation prototype.",
    "origin": "Restructured original",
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
    "project": "Sensor selection and calibration study.",
    "origin": "Restructured original",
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
    "project": "Modbus/MQTT telemetry dashboard.",
    "origin": "Restructured original",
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
    "project": "Camera discovery and live-stream viewer.",
    "origin": "Restructured original",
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
    "project": "ROS 2 simulated robot with sensor topics.",
    "origin": "Restructured original",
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
    "project": "Interactive anchored AR scene.",
    "origin": "Restructured original",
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
    "project": "Android application with tested UI.",
    "origin": "Restructured original",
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
    "project": "Deploy and benchmark an edge AI pipeline.",
    "origin": "Restructured original",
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
    "project": "Convert and execute a model with OpenVINO.",
    "origin": "Restructured original",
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
    "project": "Quantisation and throughput benchmark report.",
    "origin": "Restructured original",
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
    "project": "Profile an on-device AI model across supported targets.",
    "origin": "Restructured original",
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
    "project": "Serve a model through an API; validate target support.",
    "origin": "Restructured original",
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
    "project": "Benchmark Mojo against a Python baseline.",
    "origin": "Restructured original",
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
    "project": "Remote deployment and update demonstration; sandbox needed.",
    "origin": "Restructured original",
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
    "project": "Simulated autonomous navigation with safety checks.",
    "origin": "Restructured original",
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
    "project": "Tested spatial interface with performance report.",
    "origin": "Restructured original",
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
    "project": "Secure MCP tool server and client integration.",
    "origin": "Restructured original",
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
    "project": "Industrial Android application using iota-dm SDK.",
    "origin": "Restructured original",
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
    "project": "Time-series anomaly detector with evaluation.",
    "origin": "New proposal",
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
    "project": "Real-time video analytics pipeline with latency and accuracy report.",
    "origin": "New proposal",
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
    "project": "Reliable sensor-actuator system with fault handling.",
    "origin": "New proposal",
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
    "project": "Integrated industrial telemetry with alarms and security.",
    "origin": "New proposal",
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
    "project": "ROS 2 package with lifecycle, diagnostics and integration tests.",
    "origin": "New proposal",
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
    "project": "Fuse simulated camera/depth and inertial data; measure error.",
    "origin": "New proposal",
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
    "project": "Authenticated service with monitoring and integration tests.",
    "origin": "New proposal",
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
    "project": "Offline-capable mobile app with secure API integration.",
    "origin": "New proposal",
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
  segmentation: {
    title: 'Prerequisite-Aware Progression: Foundation → Enrichment → Specialisation',
    subtitle:
      'Every pathway sequences courses in dependency order so learners master core engineering bridges before tackling domain enrichment and production specialisations.',
    highlights: [
      'Foundation (Foundational Level • F01–F09): Shared core skills in Python, Linux, Networking, Math, ML, Git & Embedded basics',
      'Enrichment (Intermediate Level • E01–E13): Applied Deep Learning, Computer Vision, GenAI, Containers, IIoT, ROS 2, XR & Android',
      'Specialisation (Advanced Level • S01–S19): Production deployment on OpenVINO, Qualcomm AI Runtime, MAX/Mojo, ZEDEDA, MCP & iota-dm',
      '18 Pathway Capstones uniting every course project into an end-to-end deployable system',
    ],
    cta: 'Explore Pathway Sequences',
  },
  enterprise: {
    title: 'Role-Based Workforce Enablement Across 6 Engineering Tracks',
    subtitle:
      'Upskill software, embedded, AI, and field engineering teams with targeted pathways mapped directly to industrial deployment stacks.',
    highlights: [
      'Custom cohorts aligned to specific tracks from Applied ML and Edge HPC to Industrial IoT and Connected Worker Apps',
      'Shared Foundation bridges eliminate prerequisite gaps across cross-functional engineering teams',
      'Practical project milestones in every course: tested repositories, latency benchmarks, and integration reports',
      'Capstone deliverables including remote ZEDEDA fleet demos, ROS 2 packages, and MCP tool servers',
    ],
    cta: 'Request Team Cohort',
  },
  university: {
    title: 'Modular Curriculum Ready for Academic Tracks & Capstone Labs',
    subtitle:
      'Adopt individual courses or complete multi-stage pathways spanning 131 structured modules with clear project deliverables.',
    highlights: [
      'Clean separation between Foundation prerequisites, Enrichment labs, and Advanced Specialisation capstones',
      'Re-usable shared core courses (F01–F09) let departments run multiple tracks efficiently',
      'Covers industry toolchains: PyTorch, OpenVINO, Qualcomm AI Runtime, Mojo, ROS 2, ONVIF, Unity & Kotlin',
      'Structured module progression supports semester planning, technical bootcamps, and final-year capstones',
    ],
    cta: 'Request Academic Access',
  },
};

export const FAQS = [
  {
    q: 'How is the curriculum structured from Track to Module?',
    a: 'The curriculum follows a four-tier hierarchy: 6 Tracks (T01–T06) group related engineering domains; 18 Pathways (P01–P18) define prerequisite-aware learning sequences ending in a Pathway Capstone; 41 Courses (F01–F09, E01–E13, S01–S19) cover targeted competencies; and 131 ordered Modules (M01+) break each course into teachable units.',
  },
  {
    q: 'What do Foundation, Enrichment, and Specialisation mean?',
    a: 'These three segments define progressive engineering depth. Foundation (F01–F09) establishes Foundational-level prerequisites such as Python, Linux, networking, mathematics, and software engineering. Enrichment (E01–E13) provides Intermediate-level applied skills like Deep Learning, Computer Vision, NLP/GenAI, IIoT, ROS 2, XR, and Android. Specialisation (S01–S19) delivers Advanced-level production engineering and platform mastery.',
  },
  {
    q: 'Why do Foundation and Enrichment courses appear in multiple pathways?',
    a: 'Core engineering disciplines—such as Python Programming Fundamentals (F01), Software Engineering Fundamentals (F08), or Containerisation & Application Deployment (E06)—serve as shared prerequisite bridges. Learners only need to master each shared course once while unlocking multiple pathways.',
  },
  {
    q: 'What does every pathway conclude with?',
    a: 'Each of the 18 pathways culminates in a concrete Pathway Capstone—ranging from a Predictive Maintenance Model (P01) and Optimised Intel Inference Pipeline (P04) to Sensor Anomaly Detection at the Edge (P10), Autonomous Navigation in Simulation (P12), and a Connected Worker Mobile Application (P18).',
  },
  {
    q: 'Can we filter courses by Track, Pathway, or Segment level?',
    a: 'Yes. In the Pathway Sequence Explorer and Course Catalog, you can filter by any of the 6 Tracks, select any of the 18 Pathways to view courses in prerequisite-aware sequence order, or filter by Foundation (Foundational), Enrichment (Intermediate), and Specialisation (Advanced).',
  },
];
