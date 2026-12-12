import type { Project } from "@/types";

export const projects: Project[] = [
  {
    description:
      "Open-source CLI and web tool for high-volume bulk API data migrations. Streams, transforms, and dispatches millions of API requests from local files.",
    details: [
      "Benchmark: about 54,000 requests/second with zero failures in a 1M-row run. CSV input, JSONata transforms, one mock REST target and an Apple M3 Pro.",
      "Parses CSV, JSON, Excel, and Parquet sources via streaming parsers that avoid loading full files into memory",
      "Reshapes records into REST, gRPC, and GraphQL requests using JSONata and GoTemplate expressions",
      "Concurrent batch processing with goroutines, client-side round-robin/random load balancing, retries, and real-time job progress tracking",
      "Ships both a CLI and a web UI, operational in under 5 minutes, MIT licensed",
    ],
    endDate: "Mar 2026",
    images: {
      primary: "/assets/projects/bombardment.webp",
    },
    links: {
      others: [
        "https://github.com/Dhi13man/bombardment-runner",
        "https://github.com/Dhi13man/bombardment-runner/tree/HEAD/bench#readme",
      ],
      primary: "https://bombardment.dhimanseal.com",
    },
    name: "Bombardment: Bulk API Migration Tool",
    skills: [
      "Go",
      "CLI Automation",
      "REST APIs",
      "gRPC",
      "GraphQL",
      "Concurrency",
      "Data Migration",
    ],
    startDate: "Mar 2026",
  },
  {
    description:
      "I built a Model Context Protocol server and client SDK so AI assistants could query OOREP, a homeopathic repertory and materia medica database.",
    details: [
      "Published on npm with TypeScript SDK and comprehensive documentation",
      "Integrates 12+ classical and contemporary homeopathic repertories with 600+ remedies",
      "My earlier Vitest figures were 779+ tests and 94.6% coverage. On 12 Dec 2026 the README reported 1,100+ tests and 95%+ coverage.",
      "Provides structured responses with remedy weights, statistics, and guided symptom analysis workflows",
      "Includes request caching and deduplication for optimal performance and API efficiency",
      "Compatible with Claude, OpenAI, Vercel AI SDK, and LangChain through MCP protocol",
    ],
    endDate: "Present",
    images: {
      primary: "/assets/projects/oorep_mcp.webp",
    },
    links: {
      primary: "https://www.npmjs.com/package/oorep-mcp",
      others: ["https://github.com/Dhi13man/oorep-mcp"],
    },
    name: "oorep-mcp: AI-Powered Homeopathic Knowledge Integration",
    skills: [
      "TypeScript",
      "Model Context Protocol",
      "API Integration",
      "Healthcare Technology",
      "Test Driven Development",
      "SDK Development",
    ],
    startDate: "Nov 2025",
  },
  {
    description:
      "A WhatsApp bot for kirana stores and small businesses. Shopkeepers could manage inventory in their own language.",
    details: [
      "National Winner of Tata Imagination Challenge, 2024",
      "National Runner-up of Build for Bharat, Next-gen Ventures Category by ONDC, 2024",
      "Enables inventory management, order generation, and receipt issuance via text/voice/image",
      "Synchronizes inventory across online marketplaces like Shopify, Amazon, with demand insights",
    ],
    endDate: "Jun 2024",
    images: {
      primary: "/assets/projects/dostana_ai.webp",
      others: ["/assets/projects/dostana_ai-win.jpeg"],
    },
    links: {
      primary: "https://www.youtube.com/watch?v=WUNkzE9AdW0",
      others: [
        "https://www.linkedin.com/feed/update/urn:li:activity:7272536422304112640",
      ],
    },
    name: "Dostana.AI: Multi-modal Omni-channel Kirana Store Agent",
    skills: [
      "Artificial Intelligence",
      "Chatbot Development",
      "B2B Ideation",
      "SaaS Development",
    ],
    startDate: "Jan 2024",
  },
  {
    description:
      "Spring Boot library simplifying multi-datasource management through custom annotations. Published on Maven Central.",
    details: [
      "Created 2 custom annotations that generate required Bean-providing configuration classes and repositories during build process",
      "Published on Maven Central Repository - used by distributed computing teams implementing design patterns like CQRS",
      "Reduces boilerplate for teams managing 2+ JPA datasources in Spring Boot applications",
      "Comprehensive documentation with examples",
    ],
    endDate: "Present",
    images: {
      others: [],
      primary: "/assets/projects/spring_multi_data_source.jpeg",
    },
    links: {
      others: [
        "https://central.sonatype.com/artifact/io.github.dhi13man/spring-multi-data-source",
      ],
      primary: "https://github.com/dhi13man/spring-multi-data-source",
    },
    name: "spring-multi-data-source",
    skills: ["Java", "Databases", "Spring Boot"],
    startDate: "Jun 2023",
  },
  {
    description:
      "Automated Windows solution for dynamic proxy configuration across WiFi networks.",
    details: [
      "Auto-configures proxies based on network SSID",
      "CLI-configurable automation",
      "Integrated with Windows Event Scheduler",
    ],
    endDate: "Feb 2022",
    images: {
      primary: "/assets/projects/auto_proxy_wifi.webp",
    },
    links: {
      primary: "https://github.com/Dhi13man/auto_proxy_wifi",
    },
    name: "auto_proxy_wifi: Automated Proxy Configuration",
    skills: ["Python", "Windows System", "CLI Automation"],
    startDate: "Nov 2021",
  },
  {
    description:
      "I wrapped the openrouteservice API in a Dart and Flutter package.",
    details: [
      "My November 2025 notes listed 85+ likes and 160/160 pub.dev points. On 12 Dec 2026 pub.dev showed 90 likes and 150/160 points. GitHub showed 31 stars. The earlier figures of 100+ GitHub stars and 1.5K+ development teams worldwide are unverified.",
      "My original implementation included typed data models and reported 100% test coverage",
      "Received commendation from the openrouteservice team, becoming a 'Flutter Gem'",
      "Supports routing, directions, isochrones, time-distance matrices, Pelias geocoding, POIs, elevation, and route optimizations",
    ],
    endDate: "Present",
    images: {
      others: [],
      primary: "/assets/projects/open_route_service.jpeg",
    },
    links: {
      others: ["https://github.com/Dhi13man/open_route_service"],
      primary: "https://pub.dev/packages/open_route_service",
    },
    name: "open_route_service: OpenRouteService API Library",
    skills: ["Flutter", "Dart", "REST APIs", "OOP", "Test Driven Development"],
    startDate: "Sep 2021",
  },
  {
    description:
      "A null-safe Dart/Flutter package for Nordigen EU PSD2 AISP Banking API Integration.",
    details: [
      "My earlier notes describe Nordigen recognizing this as its premier Dart/Flutter community package. The original documentation link may no longer work.",
      "The account information API has been completely encapsulated",
      "My earlier notes recorded 50+ downloads, 10 likes and 160/160 pub.dev points. I didn’t record the download window.",
    ],
    endDate: "Present",
    images: {
      others: [],
      primary: "/assets/projects/nordigen_integration.webp",
    },
    links: {
      others: [
        "https://github.com/Dhi13man/nordigen_integration",
        "https://nordigen.com/en/account_information_documenation/integration/libraries/",
      ],
      primary: "https://pub.dev/packages/nordigen_integration",
    },
    name: "nordigen_integration: Open-Source Dart/Flutter library for Nordigen EU PSD2 AISP Banking API Integration",
    skills: ["Flutter", "Dart", "REST APIs", "OOP", "Test Driven Development"],
    startDate: "May 2021",
  },
  {
    description: "Real-time Hacker News viewer with Firebase/Hive integration.",
    details: [
      "Multiple stars on GitHub",
      "Can switch between Firebase Cloud Features or Local Hive Database",
    ],
    endDate: "Jan 2021",
    links: {
      primary: "https://github.com/Dhi13man/ycombinator_news_client",
    },
    name: "Hacker News Forum Client",
    skills: [
      "Flutter",
      "Firebase",
      "Firestore",
      "Hive",
      "BLoC",
      "Real-Time",
      "Local Database",
    ],
    startDate: "Dec 2020",
  },
  {
    description: "Open-source package for moor database to CSV conversion.",
    details: [
      "My earlier notes recorded over 100 downloads (period unspecified), 13 likes and 160/160 pub.dev points. On 12 Dec 2026 pub.dev showed 14 likes and 150/160 points.",
      "Allows easy exporting of Moor databases to CSV",
    ],
    endDate: "Present",
    images: {
      primary: "/assets/projects/moor2csv.webp",
    },
    links: {
      others: ["https://github.com/Dhi13man/moor2csv"],
      primary: "https://pub.dev/packages/moor2csv",
    },
    name: "moor2csv: Database Exporting Tool",
    skills: ["Flutter", "Dart", "CSV"],
    startDate: "Nov 2020",
  },
  {
    description:
      "I used Bluetooth signal strength to detect proximity for workplace contact tracing.",
    details: [
      "Cross-platform IoT Flutter application for Employee Management and Contact-Tracing",
      "BLE-RSSI based proximity detection",
      "1st Prize Winner at Robomania, NIT Silchar, 2021; Projectomania, Technex, Pune, 2021",
      "2nd Runners Up at IDEATE, Chennai, 2021",
    ],
    endDate: "Apr 2021",
    images: {
      others: [],
      primary: "/assets/projects/safesync-dashboard.jpeg",
    },
    links: {
      primary: "https://github.com/Dhi13man/SafeSyncIoT",
    },
    name: "SafeSync IoT: Employee Management and Contact Tracing Solution",
    skills: [
      "Flutter",
      "ESP32",
      "IoT",
      "BLE-RSSI",
      "Cross-Platform",
      "Wi-Fi",
      "Mesh Communication",
    ],
    startDate: "Nov 2020",
  },
  {
    description:
      "Python-based real-time hand gesture PC control system using OpenCV and ML.",
    details: [
      "Trained multiple ML models for real-time hand shape detection",
      "Integrated with OpenCV for pre-processing and faster analysis",
    ],
    endDate: "May 2020",
    links: {
      primary: "https://github.com/Dhi13man/CV-HandGestureControl",
    },
    name: "Hand Gesture Control System",
    skills: ["Python", "OpenCV", "Machine Learning", "scikit-learn"],
    startDate: "Apr 2020",
  },
  {
    description:
      "Custom Open-Source keyboard shortcut system using Num Lock/Caps Lock key states.",
    details: [
      "Integrated with Electron for cross-platform compatibility",
      "Accompanied by a full HTML/CSS/JS GUI",
    ],
    endDate: "Apr 2020",
    images: {
      others: [],
      primary: "/assets/projects/numcuts-dashboard.jpeg",
    },
    links: {
      primary: "https://github.com/Dhi13man/NumCuts",
    },
    name: "NumCuts: Keyboard Shortcut System",
    skills: ["C++", "Electron", "System Programming", "NodeJS", "HTML/CSS/JS"],
    startDate: "Apr 2020",
  },
  {
    description:
      "IoT-based driver safety system with drowsiness detection by monitoring eyes and other driver cues.",
    details: [
      "1st Prize Winner at KIIT-Fest, 2019 in KIIT University and MeiTY TIDE 2020's NIT Silchar Chapter",
      "Developed a B-Plan for the prototype and pitched it across the country",
      "Works with IoT modules (ESP8266/NodeMCU), WiFi, RF Tx-Rx, and Google Apps Scripting.",
    ],
    endDate: "Dec 2019",
    images: {
      others: [],
      primary: "/assets/projects/infrawake.jpeg",
    },
    links: {
      primary: "https://youtube.com/watch?v=hqWcnQ520LQ",
    },
    name: "InfrAwake: Driver Safety System",
    skills: [
      "IoT",
      "ESP8266",
      "NodeMCU",
      "WiFi",
      "RF Tx-Rx",
      "Google Apps Scripting",
    ],
    startDate: "Oct 2019",
  },
];
