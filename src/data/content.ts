import type { SiteContent } from './types';

// ── Single source of truth for all copy. Edit here, the whole site updates. ──

export const content: SiteContent = {
  name: 'Mihir Tale',
  role: 'ML Engineer @ Microsoft · Curious tinkerer',
  headline: ['Next question', 'awaits.'],
  intro:
    'Machine Learning Engineer and full-stack developer with experience spanning production ML, cloud systems, kernel-level GPU drivers, and AR/VR. Currently building collaborative AI agents on Microsoft Teams; previously at Intel, Deutsche Bank, Ola, and Snap. M.S. in Computer Science at USC, graduating 2026.',
  location: 'Seattle, WA',
  availability: 'ML Engineer @ Microsoft Teams · USC, 2026',
  tagline: 'Motivational Speaker for AI agents\u{1F61D}',
  contact: {
    email: 'tale@usc.edu',
    linkedin: 'https://www.linkedin.com/in/im-mihir/',
    github: 'https://github.com/mstale007',
    youtube: 'https://www.youtube.com/playlist?list=PLKUNQ6-28PB0o15S7NQZbHt6DPgfP306f',
    resumeUrl: '/resume.pdf',
  },
  stats: [
    { value: '60M+', label: 'project impressions' },
    { value: '45M+', label: 'users modeled' },
    { value: '70%', label: 'latency cut' },
    { value: '4', label: 'worlds, one dev' },
  ],
  timeline: ['microsoft', 'intel-sys', 'usc-research-ml', 'db', 'ola', 'oneplus', 'snap'],

  domains: [
    {
      id: 'web',
      index: 1,
      kicker: '01 — Web / SDE',
      title: 'Full-Stack & Web',
      tagline: 'Making complex systems feel simple.',
      description:
        'Enterprise-grade full-stack engineering — microservices, cloud migrations, ETL at scale, and design-system tooling used across teams.',
      experienceIds: ['db', 'usc-research-web'],
      projectIds: [],
      accent: 1,
    },
    {
      id: 'ml',
      index: 2,
      kicker: '02 — ML / AI',
      title: 'Machine Learning & AI',
      tagline: 'Learning what the data is trying to say.',
      description:
        'From adoption models scoring tens of millions of users to LLM agents that write and run their own analysis code — ML in production, not just notebooks.',
      experienceIds: ['microsoft', 'intel-ai', 'ola', 'usc-research-ml'],
      projectIds: ['mcp', 'kafka', 'stylegan'],
      accent: 0,
    },
    {
      id: 'systems',
      index: 3,
      kicker: '03 — Systems',
      title: 'Systems Engineering',
      tagline: 'Understanding it, all the way down.',
      description:
        'Kernel-mode GPU driver work at Intel — reading hardware registers, profiling power and performance, and squeezing signal out of the silicon.',
      experienceIds: ['intel-sys'],
      projectIds: ['tcp-rsa'],
      accent: 1,
    },
    {
      id: 'ar',
      index: 4,
      kicker: '04 — AR · VR · Gaming',
      title: 'AR / VR & Gaming',
      tagline: 'Building worlds you can step into.',
      description:
        'Snapchat AR resident and web-AR developer, plus game-engine physics work — building interactive, real-time 3D that reaches real audiences.',
      experienceIds: ['snap', 'oneplus'],
      projectIds: ['cloth', 'facegen'],
      accent: 2,
    },
  ],

  experiences: [
    // ── ML (current) ──
    {
      id: 'microsoft',
      company: 'Microsoft',
      role: 'Machine Learning Engineer',
      location: 'Redmond, WA',
      period: 'Jul 2026 — Present',
      domain: 'ml',
      summary:
        'On the Microsoft Teams team, building collaborative AI agents — systems where multiple agents (and people) work together inside the meeting and collaboration surface.',
      highlights: [
        'Building collaborative, multi-agent AI experiences for Microsoft Teams — agents that coordinate with each other and with users in real time.',
        'Taking ML from research into a product used by hundreds of millions: reliability, latency, and evaluation at Teams scale.',
      ],
      metrics: [
        { value: 'Teams', label: 'collaboration platform' },
        { value: 'multi-agent', label: 'collaborative AI' },
      ],
      stack: ['Python', 'LLM agents', 'Multi-agent', 'Azure AI'],
    },
    // ── Systems ──
    {
      id: 'intel-sys',
      company: 'Intel',
      role: 'Software Engineer Intern — GPU Drivers',
      location: 'Seattle, WA',
      period: 'May 2025 — May 2026',
      domain: 'systems',
      summary:
        'Kernel- and user-mode driver engineering for Intel Graphics: hardware register access, power/perf profiling, and automated benchmarking.',
      highlights: [
        'Enhanced the user-mode power & performance profiling tool with MSR and MMIO access to read TDP, GPU frequency, and GPU/Media throttling; fixed thermal power readings in Intel Graphics Software.',
        'Fixed GPU performance-counter reads by adding correct force-wake addresses for render and media engines on next-gen (Panther Lake) kernel-mode drivers.',
        'Analyzed profiling-tool CPU overhead across sampling rates to find the optimal resolution-vs-cost trade-off.',
        'Built automated benchmarking tools running host-to-client LLM inferences to stress systems and capture GPU/NPU power & perf across platforms and driver versions.',
      ],
      metrics: [
        { value: 'MSR/MMIO', label: 'register access' },
        { value: 'Panther Lake', label: 'next-gen silicon' },
      ],
      stack: ['C++', 'C', 'Kernel-mode', 'MSR/MMIO', 'Windows'],
    },
    // ── ML ──
    {
      id: 'intel-ai',
      company: 'Intel',
      role: 'Software Engineer Intern — AI / Automation',
      location: 'Seattle, WA',
      period: 'May 2025 — May 2026',
      domain: 'ml',
      summary:
        'An LLM agent that writes and safely executes its own Python to analyze driver performance and root-cause regressions.',
      highlights: [
        'Built an analytics agent on gpt-oss-120b (vLLM) with a gpt-oss-20b draft model for speculative decoding, generating and executing Python to analyze driver performance and author regression root-cause reports.',
        'Designed an isolated, sandboxed Flask execution environment with strict import controls, prompt guardrails, and adaptive retry logic for safe AI-generated code execution.',
        'Devised 4 custom UX-vs-performance metrics and shipped a Plotly.js data-viz app in Angular, with end-to-end CI/CD via GitHub Actions.',
      ],
      metrics: [
        { value: 'gpt-oss-120b', label: 'on vLLM' },
        { value: 'sandboxed', label: 'code execution' },
      ],
      stack: ['Python', 'vLLM', 'Flask', 'Angular', 'Plotly.js', 'LLM agents'],
    },
    {
      id: 'ola',
      company: 'Ola',
      role: 'Data Science Intern',
      location: 'Bengaluru, India',
      period: 'Jan 2022 — Jun 2022',
      domain: 'ml',
      summary:
        'Production ML for Ola Money — adoption modeling, conversational AI, and batch scoring pipelines at tens-of-millions scale.',
      highlights: [
        'Lifted Ola Money Postpaid+ conversion by 54% with a tree-based adoption model scoring 45M+ users for targeted marketing, validated by A/B testing.',
        'Built a language-understanding & response-generation module with Microsoft MPNet and RASA for a voicebot handling promo calls and late-fee reminders.',
        'Built offline batch-prediction pipelines scoring 37M+ users and tracking model relevance with Apache Oozie and Hive.',
        'Designed a synthetic-data pipeline for an image-segmentation model (resale-value predictor) using Meshroom photogrammetry and Blender randomization.',
      ],
      metrics: [
        { value: '+54%', label: 'conversion lift' },
        { value: '45M+', label: 'users scored' },
      ],
      stack: ['Python', 'MPNet', 'RASA', 'Hive', 'Oozie', 'Blender'],
    },
    {
      id: 'usc-research-ml',
      company: 'USC Viterbi — Office of Research',
      role: 'Research Assistant (IEEE paper)',
      location: 'Seattle, WA',
      period: 'Apr 2025 — May 2026',
      domain: 'ml',
      summary:
        'NLP-driven analysis of the US semiconductor job market for a forthcoming IEEE paper.',
      highlights: [
        'Analyzed 13,000+ job roles, using BERT and Gemma to extract structured information from unstructured text and forecast regional employment needs.',
        'Built an on-demand job-scraping dashboard (Angular + Flask) deployed on AWS EC2 with MySQL RDS.',
      ],
      metrics: [{ value: '13k+', label: 'roles analyzed' }],
      stack: ['BERT', 'Gemma', 'Python', 'Angular', 'Flask', 'AWS'],
    },
    // ── Web / SDE ──
    {
      id: 'db',
      company: 'Deutsche Bank',
      role: 'Software Developer',
      location: 'Pune, India',
      period: 'Jul 2022 — Jul 2024',
      domain: 'web',
      summary:
        'Full-stack engineering for Enterprise Risk Management — re-architecting monoliths, migrating to GCP, and building design-system tooling.',
      highlights: [
        'Cut p99 latency on critical flows by 70% by redesigning a monolith into microservices and migrating from on-prem to Google Cloud Platform.',
        'Built ETL pipelines with Composer (Airflow) and Dataflow ingesting 15+ source feeds into BigQuery and CloudSQL, orchestrated asynchronously via Pub/Sub.',
        'Designed a generic data-validation framework with 50+ operators, deployed as an Express/Spring Boot microservice on GKE via Terraform.',
        'Built a 40+ component Angular library with the UX team, documented in Storybook; added Spring Security + Azure IAM RBAC across 10+ microservices.',
      ],
      metrics: [
        { value: '70%', label: 'p99 latency ↓' },
        { value: '40+', label: 'UI components' },
      ],
      stack: ['Java', 'Angular', 'Spring Boot', 'GCP', 'BigQuery', 'Terraform', 'GKE'],
    },
    {
      id: 'usc-research-web',
      company: 'USC Viterbi — Office of Research',
      role: 'Research Assistant — Dashboard',
      location: 'Seattle, WA',
      period: 'Apr 2025 — May 2026',
      domain: 'web',
      summary: 'Full-stack scraping & analytics dashboard powering the semiconductor job-market study.',
      highlights: [
        'Built an on-demand data-scraping dashboard with Angular and Flask, deployed on AWS EC2 with a MySQL RDS backend.',
      ],
      stack: ['Angular', 'Flask', 'AWS EC2', 'MySQL'],
    },
    // ── AR / VR ──
    {
      id: 'snap',
      company: 'Snap Inc.',
      role: 'AR Creator Resident',
      location: 'Remote',
      period: 'Oct 2020 — Nov 2020',
      domain: 'ar',
      summary: 'Selected AR resident building Lenses for Snapchat at global scale.',
      highlights: [
        'Built Snapchat AR Lenses that reached 60M+ impressions and 15K+ subscribers.',
      ],
      metrics: [
        { value: '60M+', label: 'impressions' },
        { value: '15K+', label: 'subscribers' },
      ],
      stack: ['Lens Studio', 'AR', 'JavaScript'],
      links: [{ label: 'Snapchat', url: 'https://www.snapchat.com/' }],
    },
    {
      id: 'oneplus',
      company: 'OnePlus',
      role: 'Web AR Developer',
      location: 'India',
      period: 'Sep 2021 — Oct 2021',
      domain: 'ar',
      summary: 'Web-based AR for a national retail campaign, shipped in two weeks.',
      highlights: [
        'Built a Web AR app with A-Frame and AR.js for the OnePlus × Harry Potter Watch launch, deployed across 16 flagship stores in India — 2K+ users over 10 days.',
      ],
      metrics: [
        { value: '16', label: 'retail stores' },
        { value: '2 wks', label: 'to ship' },
      ],
      stack: ['A-Frame', 'AR.js', 'WebXR', 'JavaScript'],
    },
  ],

  projects: [
    {
      id: 'mcp',
      title: 'MCP Tool Discovery — RAG + BM25',
      blurb:
        'A robust tool-discovery system for the Model Context Protocol using RAG with BM25 reranking. Benchmarked across 250+ tools on MCPBench — less prompt bloat, better accuracy.',
      domain: 'ml',
      tags: ['RAG', 'BM25', 'fast-mcp', 'LLM'],
      metrics: [{ value: '250+', label: 'tools benchmarked' }],
      featured: true,
    },
    {
      id: 'kafka',
      title: 'Real-time Incremental Learning',
      blurb:
        'A microservice architecture streaming new data via Apache Kafka to a Flask backend for online prediction and incremental training of a TensorFlow model, with versioning on TF Serving + Docker.',
      domain: 'ml',
      tags: ['Kafka', 'TensorFlow', 'TF Serving', 'Docker'],
      links: [{ label: 'GitHub', url: 'https://github.com/mstale007/Incremental_Model_Kafka' }],
      featured: true,
    },
    {
      id: 'stylegan',
      title: 'Faces from Text — StyleGAN',
      blurb:
        "A generative architecture that searches NVIDIA StyleGAN's latent space from text prompts to synthesize high-quality faces, with a noise-based iterative variation scheme.",
      domain: 'ml',
      tags: ['PyTorch', 'StyleGAN', 'Generative'],
    },
    {
      id: 'cloth',
      title: 'Cloth-in-Wind Simulation',
      blurb:
        "A real-time cloth simulation in the Prime Engine (C++) using a spring-mass model and Hooke's Law — realistic behavior under wind and gravity.",
      domain: 'ar',
      tags: ['C++', 'Prime Engine', 'Physics', 'Simulation'],
      links: [{ label: 'Demo', url: 'https://www.youtube.com/watch?v=z1H4-dOCQuk' }],
      featured: true,
    },
    {
      id: 'facegen',
      title: 'Face Generation (Conditioned)',
      blurb:
        'Conditionally-trained generative model producing faces from textual feature descriptions — an iterative, noise-driven latent exploration.',
      domain: 'ar',
      tags: ['PyTorch', 'Generative', 'Research'],
    },
    {
      id: 'tcp-rsa',
      title: 'TCP Sockets + RSA in C',
      blurb:
        'A client–server architecture in C using raw TCP sockets (socket.h) with RSA encryption for all messages in transit.',
      domain: 'systems',
      tags: ['C', 'Sockets', 'RSA', 'Networking'],
      links: [{ label: 'GitHub', url: 'https://github.com/mstale007/RSA-Client-Server-SecureMessaging-in-C' }],
    },
  ],

  videos: {
    kicker: '( The lab )',
    intro:
      "I make things and then make videos about them — build logs, teardowns, and hands-on reviews. It's where the curiosity lives out loud.",
    playlists: [
      {
        id: 'tech',
        title: 'Tech Projects',
        blurb: 'Build logs and experiments — hardware, software, and everything wedged between them.',
        url: 'https://www.youtube.com/watch?v=6X82Ug0cG28&list=PLKUNQ6-28PB0o15S7NQZbHt6DPgfP306f',
        videoId: '6X82Ug0cG28',
      },
      {
        id: 'vr',
        title: 'VR Game Reviews',
        blurb: 'Hands-on, inside-the-headset reviews of virtual-reality games.',
        url: 'https://www.youtube.com/watch?v=c8f8UsoDofs&list=PLKUNQ6-28PB0O7kntJ0cU52km1tVoMfKd',
        videoId: 'c8f8UsoDofs',
      },
    ],
  },

  achievements: [
    {
      id: 'gemini-hack',
      title: 'Winner — Google DeepMind Gemini Hackathon',
      detail: 'First-place win at the Google DeepMind Gemini Hackathon.',
      year: '2026',
      href: 'https://www.linkedin.com/feed/update/urn:li:activity:7445130393160253459/',
    },
    {
      id: 'temscon',
      title: 'Paper Presented — IEEE TEMSCON 2025',
      detail: 'Presented a research paper at IEEE TEMSCON, San Diego.',
      year: '2025',
      href: 'https://www.linkedin.com/feed/update/urn:li:activity:7442223721689366528/',
    },
    {
      id: 'digital-india',
      title: 'Winner — Google Build for Digital India 2020',
      detail: 'Team iSpeakfree.ly. Featured on the official Google Blog.',
      year: '2020',
      href: 'https://blog.google/',
    },
    {
      id: 'teachable',
      title: 'Google Teachable Machine — Open Source',
      detail: "Contributor to Google Creative Labs' Teachable Machine (50+ GitHub stars); featured in the Awesome Teachable Machine list.",
      year: '2020',
    },
    {
      id: 'snap-res',
      title: 'Snap Inc. AR Creator Resident',
      detail: '60M+ impressions and 15K+ subscribers across published AR Lenses.',
      year: '2020',
    },
  ],

  skills: [
    { label: 'Languages', items: ['C++', 'C', 'Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'R'] },
    { label: 'ML / AI', items: ['PyTorch', 'TensorFlow', 'ONNX', 'vLLM', 'BERT', 'RASA', 'Apache TVM'] },
    { label: 'Web / Cloud', items: ['React', 'Angular', 'Spring Boot', 'Flask', 'Express', 'GCP', 'AWS', 'BigQuery'] },
    { label: 'AR / VR / Game', items: ['Lens Studio', 'A-Frame', 'AR.js', 'ARCore', 'Unity', 'Blender'] },
    { label: 'Systems / Infra', items: ['Kernel-mode', 'MSR/MMIO', 'Docker', 'Kubernetes', 'Terraform', 'CMake', 'Kafka'] },
  ],

  education: [
    {
      school: 'University of Southern California',
      degree: 'M.S. Computer Science',
      detail: 'CGPA 3.88 / 4.0 · OS, Game Engine Dev, ML, NLP, Algorithms',
      period: 'Aug 2024 — May 2026',
      location: 'Seattle, WA',
    },
    {
      school: 'Vishwakarma Institute of Technology',
      degree: 'B.Tech Computer Engineering',
      detail: 'CGPA 9.59 / 10 · Flutter Lead, Google Developer Student Club',
      period: 'Aug 2018 — Jun 2022',
      location: 'Pune, India',
    },
  ],
};
