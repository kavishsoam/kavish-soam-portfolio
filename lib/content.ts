export const profile = {
  name: "Kavish Soam",
  role: "Technical Solutions Lead",
  headline:
    "Full-stack · Node.js, TypeScript, Angular, React, AWS · Generative AI document extraction and RAG chat",
  location: "Gurugram, Haryana, India",
  email: "kavishsoam1@gmail.com",
  phone: "+91 81718 98700",
  phoneHref: "tel:+918171898700",
  linkedin: "https://www.linkedin.com/in/soam",
  github: "https://github.com/kavishsoam",
  resumePath: "/resume/Kavish-Soam-Resume.pdf",
  pronouns: "He/Him",
  languages: ["English", "Hindi"],
};

export const about = {
  lead:
    "I lead full-stack delivery for client products, from the technical conversation through architecture, build, and release.",
  body: [
    "My work sits across Node.js and TypeScript on the server, Angular, React, and Next.js on the client, and AWS Lambda for cloud-native delivery. The same path includes hybrid applications with Ionic, where a product needs a device interface.",
    "Across more than six years I have owned features end to end: requirements, implementation, debugging, release, and the client conversation that keeps scope and design aligned. Current work includes a generative AI document flow on AWS — upload, field extraction, and a RAG chatbot — where my part is integration, defects, and release.",
  ],
  focus: [
    {
      title: "Full-stack delivery",
      text: "Node.js services and Angular, React, and Next.js interfaces, carried through testing and production.",
    },
    {
      title: "Cloud-native work",
      text: "AWS Lambda and serverless delivery for client products, including hybrid apps when a device UI is required.",
    },
    {
      title: "Technical leadership",
      text: "Agile delivery, SDLC handoffs, and the client technical conversation around scope, design, and release.",
    },
  ],
};

export type SkillGroup = { title: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "HTML", "CSS", "SQL"],
  },
  {
    title: "Frontend",
    items: [
      "Angular",
      "AngularJS",
      "React.js",
      "Next.js",
      "Ionic",
      "DevExtreme",
      "Responsive web design",
    ],
  },
  {
    title: "Backend",
    items: ["Node.js", "MEAN stack", "AWS Lambda", "Serverless"],
  },
  {
    title: "Data",
    items: ["MongoDB", "PouchDB"],
  },
  {
    title: "Cloud",
    items: ["Amazon Web Services", "AWS Lambda"],
  },
  {
    title: "AI",
    items: ["Generative AI", "Retrieval-augmented generation"],
  },
  {
    title: "Delivery",
    items: [
      "Full-stack development",
      "Front-end engineering",
      "Agile",
      "Software development life cycle",
      "Data analytics",
    ],
  },
];

export type Role = {
  title: string;
  company: string;
  employment: string;
  dates: string;
  place: string;
  bullets: string[];
  stack: string[];
};

export const roles: Role[] = [
  {
    title: "Technical Solutions Lead",
    company: "Gemini Solutions Pvt Ltd",
    employment: "Full-time",
    dates: "Apr 2025 — Present",
    place: "Gurugram, Haryana · Hybrid",
    stack: ["Node.js", "TypeScript", "Angular", "React", "Next.js", "AWS Lambda"],
    bullets: [
      "Lead full-stack delivery for client products on Node.js, TypeScript, Angular, React, Next.js, and AWS Lambda.",
      "Own architecture and release for cloud-native and hybrid apps, from requirements through production.",
      "Lead an Agile team and the client technical conversation so scope, design, and delivery stay aligned.",
      "Supported a generative AI document flow on AWS: upload, field extraction, and a RAG chatbot that searches the document and writes the answer. The work covered integration, defects, and release.",
      "Cut UI response time by about 30% through debugging and front-end performance work.",
      "Raised on-time delivery by about 25% by tightening SDLC handoffs across design, build, and release.",
    ],
  },
  {
    title: "Senior Software Engineer — L2",
    company: "Gemini Solutions Pvt Ltd",
    employment: "Full-time",
    dates: "Apr 2023 — Apr 2025",
    place: "Gurugram, Haryana · Hybrid",
    stack: ["Node.js", "Angular", "React", "AWS Lambda", "Ionic"],
    bullets: [
      "Built and shipped full-stack features on Node.js, Angular, React, and AWS Lambda for client products.",
      "Implemented cloud-native and hybrid application flows, including Ionic where the product needed a device UI.",
      "Improved front-end and API performance through debugging and UI work.",
      "Partnered with clients to turn requirements into a release plan and delivered through the full SDLC.",
    ],
  },
  {
    title: "Senior Software Engineer — L1",
    company: "Gemini Solutions Pvt Ltd",
    employment: "Full-time",
    dates: "Jan 2022 — Apr 2023",
    place: "Gurugram, Haryana · Hybrid",
    stack: ["Angular", "Node.js"],
    bullets: [
      "Delivered full-stack features on Angular and Node.js for client products.",
      "Built Angular front ends and Node.js services and carried them through testing and release.",
      "Fixed production issues and tightened UI behavior as part of day-to-day delivery.",
    ],
  },
  {
    title: "Frontend Web Developer",
    company: "CargoMatrix Inc.",
    employment: "Part-time",
    dates: "Sep 2021 — Jan 2022",
    place: "Noida, Uttar Pradesh · Remote",
    stack: ["Angular", "DevExtreme"],
    bullets: [
      "Built Angular and DevExtreme screens for DHL Cargo Matrix, a logistics operations product.",
      "Implemented data-grid workflows in Angular and DevExtreme and shipped them against the product API.",
    ],
  },
  {
    title: "Senior Software Developer",
    company: "Parangat Technologies",
    employment: "Full-time",
    dates: "Mar 2020 — Dec 2021",
    place: "Noida, Uttar Pradesh · On-site",
    stack: ["Angular", "Ionic", "Node.js"],
    bullets: [
      "Designed custom Angular libraries so teams could reuse components and shorten later builds.",
      "Cut load times by about 20% by finding bottlenecks and applying front-end performance practices.",
      "Turned client requirements into shipped hybrid apps on Angular, Ionic, and Node.js.",
    ],
  },
  {
    title: "Software Developer",
    company: "Parangat Technologies",
    employment: "Full-time",
    dates: "Jun 2019 — Mar 2020",
    place: "Noida, Uttar Pradesh · On-site",
    stack: ["Angular", "Ionic", "Node.js"],
    bullets: [
      "Built hybrid application screens and APIs with Angular, Ionic, and Node.js.",
      "Diagnosed production bugs, which reduced downtime by about 15%.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "ENIMM Crews Private Limited",
    employment: "Internship",
    dates: "Dec 2018 — May 2019",
    place: "Noida, Uttar Pradesh",
    stack: ["Angular"],
    bullets: [
      "Built Angular front-end features and fixed UI defects during a six-month internship.",
    ],
  },
];

export type FlowStep = { title: string; detail: string };

export type Project = {
  slug: string;
  name: string;
  timeframe: string;
  context: string;
  summary: string;
  featured: boolean;
  role: string[];
  stack: string[];
  contributions: string[];
  outcomes: string[];
  limits?: string;
  flow?: FlowStep[];
};

export const projects: Project[] = [
  {
    slug: "document-intelligence",
    name: "Generative AI document flow",
    timeframe: "Current role · Gemini Solutions",
    context: "Technical Solutions Lead",
    featured: true,
    summary:
      "A document workflow on AWS: files are uploaded, fields are extracted, and a RAG chatbot searches the document and writes the answer.",
    role: [
      "Integration of the flow into the product.",
      "Defect fixing and release.",
    ],
    stack: ["AWS", "Generative AI", "Retrieval-augmented generation"],
    contributions: [
      "Supported the path from document upload through field extraction.",
      "Supported a RAG chatbot that searches the uploaded document and writes the answer.",
      "Covered integration, defect fixing, and release.",
    ],
    outcomes: [],
    flow: [
      {
        title: "Upload",
        detail: "Documents enter the flow.",
      },
      {
        title: "Field extraction",
        detail: "Fields are pulled from the uploaded document.",
      },
      {
        title: "RAG chatbot",
        detail: "The chatbot searches that document and writes the answer.",
      },
    ],
    limits:
      "LinkedIn does not name the model, vector store, or internal services. Those details are left out.",
  },
  {
    slug: "plil-angular-migration",
    name: "PLIL application upgrade",
    timeframe: "18 months · listed on the resume",
    context: "Pramerica Life Insurance Limited",
    featured: true,
    summary:
      "Upgrade of a complex insurance application from AngularJS to Angular 16, with the migration kept in production.",
    role: ["Led the upgrade."],
    stack: ["AngularJS", "Angular 16"],
    contributions: [
      "Led the upgrade from AngularJS to Angular 16.",
      "Implemented modern Angular features aimed at scalability and user experience.",
      "Worked with cross-functional teams so the migration stayed available to end users.",
    ],
    outcomes: [
      "About a 30% improvement in application scalability and user experience.",
      "Migration kept in service, described as zero downtime with minimal disruption to end users.",
    ],
    flow: [
      { title: "AngularJS", detail: "The existing insurance application." },
      { title: "Migration", detail: "Modern Angular features, kept in service." },
      { title: "Angular 16", detail: "The upgraded application." },
    ],
    limits:
      "The resume does not name the employer of record for this engagement or the surrounding infrastructure. Internal policy and claims logic are not described here.",
  },
  {
    slug: "dhl-cargo-matrix",
    name: "DHL Cargo Matrix",
    timeframe: "Sep 2021 — Jan 2022",
    context: "CargoMatrix Inc. · Part-time · Remote",
    featured: true,
    summary:
      "Angular and DevExtreme screens for a logistics product used to manage DHL order shipments.",
    role: [
      "Frontend web developer on data-grid workflows.",
      "Shipped screens against the product API.",
    ],
    stack: ["Angular", "DevExtreme"],
    contributions: [
      "Built Angular and DevExtreme screens for DHL Cargo Matrix.",
      "Implemented data-grid workflows and shipped them against the product API.",
    ],
    outcomes: [],
    limits:
      "Dates follow the CargoMatrix role on LinkedIn. Shipment operations beyond the data-grid work are not described.",
  },
  {
    slug: "healthybazar",
    name: "HealthyBazar",
    timeframe: "6 months · listed on the resume",
    context: "Healthcare commerce and care coordination",
    featured: false,
    summary:
      "An online platform for medicine sales, doctor–patient communication, and appointment booking.",
    role: ["Developed the platform described on the resume."],
    stack: [],
    contributions: [
      "Built an online platform for medicine sales, doctor–patient communication, and appointment booking.",
      "Integrated secure messaging for real-time interaction between doctors and patients.",
      "Implemented appointment scheduling.",
      "Enabled e-commerce for medicine purchases.",
    ],
    outcomes: [],
    limits:
      "The resume leaves two outcome figures as placeholders, so those figures are omitted. It does not name the technology stack or the employer.",
  },
  {
    slug: "massage-now",
    name: "Massage Now",
    timeframe: "7 months · listed on the resume",
    context: "Booking and scheduling",
    featured: false,
    summary:
      "An Angular application for massage bookings, appointment tracking, and calendar access across devices.",
    role: ["Developed the Angular application described on the resume."],
    stack: ["Angular"],
    contributions: [
      "Developed an Angular application to manage massage bookings and scheduling.",
      "Streamlined appointment tracking and calendar integration.",
      "Implemented a responsive layout for access across devices.",
    ],
    outcomes: [
      "About a 20% increase in user engagement, attributed to the responsive layout.",
    ],
  },
  {
    slug: "fortis-healthcare",
    name: "Fortis Healthcare",
    timeframe: "7 months · listed on the resume",
    context: "Healthcare operations",
    featured: false,
    summary:
      "A seven-month engagement on healthcare operations, process improvement, and service delivery.",
    role: [
      "Led the engagement described on the resume.",
      "Worked with cross-functional teams on healthcare solutions.",
    ],
    stack: [],
    contributions: [
      "Led the project for 7 months.",
      "Collaborated with cross-functional teams to design and deploy healthcare solutions.",
      "Used data analytics to identify performance gaps.",
    ],
    outcomes: [
      "About a 20% gain in operational efficiency from process improvements.",
      "About a 15% increase in patient satisfaction scores.",
      "About a 10% reduction in service delivery times.",
    ],
    limits:
      "The resume does not name the technology stack, the employer of record, or the systems behind these outcomes.",
  },
  {
    slug: "tagic-server",
    name: "Tagic Server",
    timeframe: "12 months · listed on the resume",
    context: "Car and motorcycle insurance",
    featured: false,
    summary:
      "Lifecycle work for car and motorcycle insurance: policy issuance, claims processing, and customer service.",
    role: [
      "Oversaw the lifecycle described on the resume.",
      "Coordinated cross-functional teams across policy, claims, and service.",
    ],
    stack: [],
    contributions: [
      "Oversaw end-to-end lifecycle management for car and motorcycle insurance products.",
      "Coordinated teams so policy issuance, claims processing, and customer service stayed connected.",
      "Worked on streamlining insurance workflows.",
    ],
    outcomes: [],
    limits:
      "The resume includes an unfilled processing-time figure, so no percentage is shown. Product rules and internal systems are not described.",
  },
  {
    slug: "vyom-emaar",
    name: "VYOM by Emaar",
    timeframe: "12 months · listed on the resume",
    context: "EMAAR resale properties, UAE",
    featured: false,
    summary:
      "A project the resume describes as a showcase of EMAAR resale properties, including communities such as Downtown Dubai, Dubai Marina, Arabian Ranches, and Dubai Hills Estate.",
    role: [],
    stack: [],
    contributions: [],
    outcomes: [],
    limits:
      "The resume describes the property offering and EMAAR’s market position. It does not record the technical stack or Kavish’s implementation responsibilities, so this page does not invent them.",
  },
  {
    slug: "angular-libraries",
    name: "Shared Angular libraries",
    timeframe: "Mar 2020 — Dec 2021",
    context: "Parangat Technologies",
    featured: false,
    summary:
      "Custom Angular libraries so teams could reuse components, alongside hybrid applications on Angular, Ionic, and Node.js.",
    role: ["Senior Software Developer at Parangat Technologies."],
    stack: ["Angular", "Ionic", "Node.js"],
    contributions: [
      "Designed custom Angular libraries so teams could reuse components and shorten later builds.",
      "Turned client requirements into shipped hybrid apps on Angular, Ionic, and Node.js.",
      "Looked for front-end bottlenecks and applied performance practices.",
    ],
    outcomes: [
      "About a 20% reduction in load times from the front-end performance work.",
    ],
  },
];

export const certifications = [
  {
    name: "AI and Innovation: How MongoDB Enables a Resilient AI Strategy",
    issuer: "MongoDB",
    date: "Nov 2026",
    note: "Credly foundational skill badge. A short course and a five-question skill check covering data for AI, RAG, and AI agents.",
    href: "https://www.credly.com/badges/2ab13404-85d8-4042-afb2-000811d70ec2",
  },
  {
    name: "Angular (Full App) with Angular Material, Angularfire & NgRx",
    issuer: "Udemy",
    date: "Apr 2023",
    note: "Credential UC-66298288-6734-40ec-9a60-7885887a7d9d.",
    href: "https://www.udemy.com/certificate/UC-66298288-6734-40ec-9a60-7885887a7d9d/",
  },
  {
    name: "SQL",
    issuer: "cognitiveclass.ai",
    date: "Listed on the March 2026 resume",
    note: "Named on the resume. A credential link was not on the profile.",
    href: "",
  },
  {
    name: "JavaScript Tutorial",
    issuer: "Sololearn",
    date: "Sep 2018",
    note: "Credential CT-LS3W9CV1.",
    href: "https://www.sololearn.com/Certificate/CT-LS3W9CV1/pdf",
  },
  {
    name: "SQL Fundamentals",
    issuer: "Sololearn",
    date: "Sep 2018",
    note: "Credential CT-3SHZE68A.",
    href: "https://www.sololearn.com/Certificate/CT-3SHZE68A/pdf",
  },
  {
    name: "jQuery Tutorial",
    issuer: "Sololearn",
    date: "Sep 2018",
    note: "Credential CT-G6UXIWXG.",
    href: "https://www.sololearn.com/Certificate/CT-G6UXIWXG/pdf",
  },
  {
    name: "PHP Tutorial",
    issuer: "Sololearn",
    date: "Sep 2018",
    note: "Credential CT-UGFXDMEH.",
    href: "https://www.sololearn.com/Certificate/CT-UGFXDMEH/pdf",
  },
  {
    name: "HTML Fundamentals",
    issuer: "Sololearn",
    date: "Sep 2017",
    note: "Credential CT-UI3CSDM6. LinkedIn also records a passed HTML skill assessment.",
    href: "https://www.sololearn.com/Certificate/CT-UI3CSDM6/pdf",
  },
  {
    name: "Java Tutorial",
    issuer: "Sololearn",
    date: "Sep 2017",
    note: "Credential CT-LPUPYUM6.",
    href: "https://www.sololearn.com/Certificate/CT-LPUPYUM6/pdf",
  },
  {
    name: "Front-End Development",
    issuer: "LinkedIn Skill Assessment",
    date: "Passed",
    note: "Listed on the LinkedIn skills section.",
    href: "",
  },
];

export const education = [
  {
    school: "Vishveshwarya Group of Institutions",
    detail: "Vishveshwaraiya Institute of Engineering & Technology, Gautam Buddha Nagar",
    credential: "B.Tech, Computer Science and Engineering",
    dates: "2014 — 2018",
    note: "70%",
  },
  {
    school: "Senior secondary",
    detail: "CBSE",
    credential: "12th · English",
    dates: "",
    note: "70%",
  },
  {
    school: "Secondary",
    detail: "CISCE",
    credential: "10th · English",
    dates: "",
    note: "67%",
  },
];

export function projectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
