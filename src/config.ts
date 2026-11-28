export const siteConfig = {
  name: "Nick Nguyen",
  title: "Software Engineer — backend, systems, and applied AI",
  description:
    "Portfolio of Nick Nguyen, a software engineer in San Diego working across backend systems, data pipelines, and applied AI",
  accentColor: "#1d4ed8",
  social: {
    email: "nguyennick2005@gmail.com",
    linkedin: "https://linkedin.com/in/nicknguyen0201",
    github: "https://github.com/nicknguyen0201",
  },
  aboutMe:
    "I'm a Computer Science senior at UC San Diego, graduating December 2026, originally from Vietnam and now based in San Diego. I work across backend systems, data pipelines, and applied AI, and I'm comfortable anywhere from C and GPU kernels up through a React interface. I like understanding systems at the root before building on them — I read the SGLang and vLLM serving source before working with a serving engine. I'm currently seeking new grad software engineering roles starting January 2027.",
  skills: [
    "Python",
    "C",
    "C++",
    "JavaScript",
    "TypeScript",
    "Swift",
    "HTML",
    "CSS",
    "SQL",
    "ETL",
    "AWS (EC2, S3, GPU Instances)",
    "Docker",
    "Linux",
    "CI/CD",
    "Self-Hosted Model Serving (SGLang, vLLM)",
    "Transformer Fine-Tuning",
    "OpenCL & GPU Kernel Development",
    "Concurrency",
    "TCP/IP & IP Routing",

  ],
  projects: [
    {
      name: "SEC Filings Analysis Pipeline",
      description:
        "An LLM-backed document pipeline that ingests the full daily SEC filings feed — 8-Ks for material events, Form 4s for insider transactions — and turns unstructured regulatory prose into structured, queryable records in PostgreSQL. Processes 200+ filings a day, reducing a typical 1.7MB submission to a summary readable in under a minute. Self-hosted Qwen2.5-7B on a single EC2 T4 instance rather than calling an external API, reaching 439 documents/hour by benchmarking latency and throughput across batching and KV cache configurations. Runs unattended nightly with structured logging and failure handling so partial failures surface instead of silently writing bad records.",
      link: "https://github.com/nicknguyen0201/inhouse",
      skills: ["Python", "SGLang", "AWS", "PostgreSQL", "Docker"],
    },
    {
      name: "Prefix Cache Reimplementation and Benchmark Study",
      description:
        "Read the SGLang and vLLM serving source, then built simplified Python reimplementations of SGLang's token-indexed radix tree and vLLM's chained block-hash prefix caches, plus a benchmark harness replaying identical synthetic workloads through both. Findings: token-level matching beat 16-token blocks by 4–7 points on agent-style traces; at matched granularity the two eviction policies barely differ, and which one needs less memory flips by workload (radix roughly 11% less on agent traces, roughly 13% more on fanout). Backed by 50 unit tests, an equivalence check at equal page size, and a running accounting check against the tree.",
      link: "https://github.com/nicknguyen0201/Prefix_Tree_SGLang_vLLM_Reimplementation",
      skills: ["Python"],
    },
    {
      name: "Genuinely",
      description:
        "A full-stack social platform serving 120+ users and producing 300+ matches, built and deployed end to end. React/TypeScript front end over a Python API and PostgreSQL, with authentication and role-based access control via Supabase so each user's data stayed scoped to that user. Matching used embeddings over survey responses. CI/CD automated through GitHub Actions; owned monitoring and production incident response.",
      link: "https://github.com/nicknguyen0201/Genuinely-Showcase",
      skills: ["Python", "PostgreSQL", "React", "TypeScript", "Supabase"],
    },
    {
      name: "Multi-Router IP Forwarding System",
      description:
        "A low-level packet-forwarding engine in C running across a four-router Mininet topology: per-packet inspection, longest-prefix-match routing, ARP state management, ICMP error handling, TTL decrement and checksum recomputation. Most of the work was tracking down defects that escaped initial testing — byte-order mismatches in LPM comparisons, use-after-free in ARP sweeps, silent ICMP checksum corruption — by forming hypotheses and testing them against packet-level evidence. Validated end to end with automated integration tests.",
      skills: ["C", "Mininet", "Docker", "POX"],
    },
    {
      name: "GPU-Accelerated CNN Implementation",
      description:
        "Implemented convolutional neural network algorithms from scratch in OpenCL, writing the GPU kernels directly rather than calling an existing deep learning framework. Working at the level where arithmetic, memory access patterns, and parallelism are all explicit — the layer underneath what frameworks abstract away. Coursework for Parallel Computing.",
      skills: ["OpenCL", "C"],
    },
    {
      name: "Memory Corruption Vulnerability Analysis",
      description:
        "Analyzed stack-based memory corruption vulnerabilities in C programs at the assembly level, using gdb to trace how control flow behaves under malformed input. Studied how modern mitigations — stack canaries, ASLR, DEP/NX — defend against this class of vulnerability, and why each raises the cost of an attack differently. Coursework for Computer Security.",
      skills: ["C", "x86 Assembly", "gdb"],
    },
    {
      name: "Gym Tracker (iOS)",
      description:
        "A native iOS workout tracking app with data persistence and full CRUD, built from a complete product spec including wireframes.",
      link: "https://github.com/nicknguyen0201/iOS-Gym-Tracker-App",
      skills: ["Swift", "UIKit", "Xcode"],
    },
    {
      name: "Club Triton",
      description:
        "A multiplayer browser game styled after UC San Diego landmarks, built with a cross-functional team following Agile practices.",
      skills: ["HTML", "CSS", "JavaScript"],
    },
  ],
  experience: [
    {
      company: "Thanh Nhan Co., Ltd (Vietnam)",
      title: "Software Engineer Intern",
      dateRange: "Jun 2026 - Aug 2026",
      bullets: [
        "Built a full-stack internal application for the PC and hardware retailer's pricing team: a Python pipeline ingesting 3,000+ catalog items daily across 8 competitor sources into a PostgreSQL store of 900,000+ records, surfaced through a dashboard the team used to make purchasing decisions, replacing a manual process that consumed 40 hours per week with one taking 3",
        "Diagnosed a performance problem the team had misattributed: profiling showed a slow dashboard was bottlenecked in the database read path rather than the UI, and restructuring the query path cut load time by 63%",
        "Reproduced a defect that appeared only under concurrent load, traced it to blocking I/O, verified the fix held, and documented it — making the slowest component 48% faster",
        "Surfaced the analysis that drove repricing of 47% of the catalog",
      ],
    },
    {
      company: "UC San Diego — Advisor: Yufan Zhuang, PhD & Prof. Jingbo Shang",
      title: "Research — Deep Learning for Tabular Data & Clustering",
      dateRange: "Sep 2024 - May 2025",
      bullets: [
        "Fine-tuned the TabPFN transformer for unsupervised clustering; built the evaluation framework and benchmarked against 20+ k-means-family baselines across 80+ datasets",
        "Led a team of four; the approach outperformed k-means on small datasets",
        "Designed evaluation systems pairing deterministic baselines against lightweight ML to isolate where a model earns its place over heuristic rules",
      ],
    },
    {
      company: "UC San Diego New Student Program",
      title: "Orientation Leader",
      dateRange: "2026",
      bullets: [
        "Leads campus tours and orientation sessions for 100+ incoming students",
      ],
    },
  ],
  education: [
    {
      school: "University of California, San Diego — La Jolla, CA",
      degree: "Bachelor of Science, Computer Science",
      dateRange: "Sep 2024 - Dec 2026",
      achievements: [
        "Relevant coursework: Operating Systems, Computer Networking, Parallel Computing, Database Systems, Deep Learning, Computer Security",
        "CodePath iOS Development Certification (Swift)",
      ],
    },
    {
      school: "Green River College — Auburn, WA",
      degree: "Computer Science",
      dateRange: "Jun 2022 - Jun 2024",
      achievements: [
        "Transferred to UC San Diego",
      ],
    },
  ],
};
