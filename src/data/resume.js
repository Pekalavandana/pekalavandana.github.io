// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Pekala Vandana',
  firstName: 'Vandana',
  title: 'AI Engineer',
  roles: [
    'AI Engineer',
    'Backend & API Systems Engineer',
    'Python · Data · Distributed Services',
    'IIT Kharagpur Graduate',
  ],
  tagline:
    'I build the production backbone that intelligent systems run on: secure APIs, orchestration layers and data pipelines that are reliable at scale.',
  location: 'India',
  email: 'vandypekala@gmail.com',
  phone: '+91 9966989483',
  showPhone: false, // set to true to show the phone number on the site
  github: 'https://github.com/Pekalavandana',
  linkedin: 'https://www.linkedin.com/in/vandana-pekala-048a30211/',
  resume: 'Pekala_Vandana_Resume.pdf',
}

export const about = [
  "I'm a Software Development Engineer at CAMS and an IIT Kharagpur B.Tech + M.Tech (dual degree) graduate, moving into AI engineering. My day-to-day is the hard part of shipping AI that people rarely see: multi-tenant services, orchestration across 90+ APIs, access control and tests that keep everything honest.",
  'I work with Python, NumPy and Pandas on the data side, and with GraphQL, gRPC, Spring Boot and Node.js on the service side. That mix suits LLM-powered products, where model calls, tools, retrieval and compliance all have to be wired together safely.',
]

export const stats = [
  { to: 90, suffix: '+', label: 'APIs unified behind one integration layer', accent: 'sky' },
  { to: 100, suffix: '%', label: 'Unit & functional test coverage', accent: 'teal' },
  { to: 17, prefix: '#', label: 'Global rank, CodeChef Starters 37', accent: 'amber' },
  { to: 366, prefix: 'AIR ', label: 'JEE Mains Paper-2, of 1.8L+ candidates', accent: 'coral' },
]

export const statement =
  'I build the reliable systems behind intelligent products: orchestration layers, secure multi-tenant APIs, and the data and tests that keep them honest.'

export const focus = [
  {
    icon: 'orchestrate',
    title: 'Orchestration layers',
    accent: 'violet',
    short: 'Routing 90+ APIs by type, the same pattern as agent tool-calling.',
    text: 'Integration layers that route requests across dozens of services by type, with robust exception handling. This is the same pattern as tool-calling and agent routing.',
  },
  {
    icon: 'shield',
    title: 'Secure, compliant systems',
    accent: 'teal',
    short: 'Multi-tenant, RBAC and audit-ready by design.',
    text: 'Multi-tenant eKYC, RBAC and audit-ready reporting for regulated finance. These are the guardrails AI products need before they reach users.',
  },
  {
    icon: 'data',
    title: 'Data & analytics',
    accent: 'amber',
    short: 'Python, Pandas and NumPy, plus real-time analytics.',
    text: 'Python, Pandas, NumPy and Matplotlib for analysis, plus real-time compliance analytics and dashboards for decision-making.',
  },
  {
    icon: 'test',
    title: 'Reliability & evaluation',
    accent: 'coral',
    short: '100% test coverage. Evals are the same discipline.',
    text: 'Unit and functional tests at 100% coverage. I bring the same discipline to evaluating model outputs as to testing APIs.',
  },
]

export const journey = [
  { year: '2019', accent: 'sky', title: 'IIT Kharagpur', sub: 'B.Tech + M.Tech begins', icon: 'cap' },
  { year: '2022', accent: 'amber', title: 'KodeinKGP', sub: 'Hackathon build', icon: 'trophy' },
  { year: '2023', accent: 'teal', title: 'MacroCosmos', sub: 'Backend intern', icon: 'server' },
  { year: '2024', accent: 'violet', title: 'CAMS', sub: 'SDE · graduated', icon: 'hub' },
  { year: 'Next', accent: 'coral', title: 'AI Engineer', sub: 'Open to roles', icon: 'zap', next: true },
]

export const experience = [
  {
    company: 'CAMS',
    role: 'Software Development Engineer',
    period: 'Jul 2024 – Present',
    location: 'India',
    groups: [
      {
        name: 'KYC Hub',
        points: [
          'Developed a multi-tenant eKYC processing hub with secure REST APIs and a centralized orchestration dashboard, enabling seamless partner-driven onboarding.',
          'Implemented role-based access control (RBAC) with hierarchical dashboards and dynamic reporting, a single source of truth for KYC/IPV statuses and real-time compliance analytics.',
        ],
      },
      {
        name: 'API Modernization',
        points: [
          'Designed an integration layer with GraphQL and gRPC, managing 90+ APIs dynamically by type with robust exception handling.',
          'Defined and maintained gRPC APIs with Swagger for clear specifications and seamless integration.',
          'Developed unit and functional tests (UTs & FTs) with 100% coverage, ensuring reliable microservices.',
        ],
      },
      {
        name: 'API Rationalization',
        points: [
          'Designed and implemented an API rationalization process to standardize and optimize APIs across CAMS, improving consistency, maintainability and scalability.',
          'Ran in-depth analysis and de-duplication to find overlapping, redundant and underutilized endpoints, enabling consolidation and systematic decommissioning.',
          'Delivered a streamlined API ecosystem aligned with organizational standards and long-term scalability goals.',
        ],
      },
    ],
    tags: ['GraphQL', 'gRPC', 'REST', 'Spring Boot', 'Swagger', 'RBAC', 'Microservices'],
  },
  {
    company: 'MacroCosmos Creations',
    role: 'Backend Developer · Intern',
    period: 'Jan 2023 – Jun 2023',
    location: 'Bangalore',
    link: 'https://www.macrocosmoscreations.com/',
    groups: [
      {
        name: 'CarbonTokens Marketplace',
        points: [
          'Collaborated with a team to lead web development of a CarbonTokens cryptocurrency marketplace, ensuring smooth functionality and user experience.',
          'Developed secure, scalable RESTful APIs with Node.js and Express.js, following best practices for authentication and data protection.',
          'Integrated a MySQL database with optimized schemas for data integrity, performance and scalability.',
          'Debugged and tested with SQL Workbench, VS Code and Postman, collaborating via Git.',
        ],
      },
    ],
    tags: ['Node.js', 'Express.js', 'MySQL', 'REST', 'Auth'],
  },
]

export const projects = [
  {
    title: 'eKYC Orchestration Hub',
    accent: 'violet',
    kind: 'CAMS · Production',
    description: 'Multi-tenant onboarding hub with partner REST APIs, hierarchical RBAC dashboards and real-time compliance analytics.',
    result: 'One source of truth for KYC/IPV status',
    visual: 'kyc',
    span: 5,
    role: 'Software Development Engineer',
    timeline: 'Jul 2024 – Present',
    org: 'CAMS',
    overview:
      'A multi-tenant hub that lets partner organisations onboard investors through eKYC, with one central dashboard to orchestrate and track every case.',
    problem:
      'Partner-driven onboarding needs secure, consistent APIs for each partner, and operations and compliance teams need one reliable view of where every KYC and IPV case stands.',
    did: [
      'Developed the multi-tenant eKYC processing hub, exposing secure REST APIs to partners.',
      'Built the centralised orchestration dashboard that drives partner onboarding end to end.',
      'Implemented role-based access control (RBAC) with hierarchical dashboards for each level of the organisation.',
      'Added dynamic reporting and real-time compliance analytics over KYC/IPV statuses.',
    ],
    outcomes: ['A single source of truth for KYC/IPV statuses', 'Seamless partner-driven onboarding', 'Real-time compliance visibility'],
    stack: ['REST APIs', 'RBAC', 'Microservices', 'Dashboards', 'Analytics'],
    ai: 'Tenant isolation, role-scoped access and audit-ready reporting are the same guardrails an LLM product needs before it touches regulated user data.',
  },
  {
    title: 'CarbonTokens Marketplace',
    accent: 'teal',
    kind: 'MacroCosmos',
    description: 'Secure Node.js + Express APIs with authentication and an optimized MySQL schema.',
    result: 'Secure API backbone for a crypto marketplace',
    visual: 'dock',
    span: 3,
    role: 'Backend Developer (Intern)',
    timeline: 'Jan 2023 – Jun 2023',
    org: 'MacroCosmos Creations · Bangalore',
    link: 'https://www.macrocosmoscreations.com/',
    linkLabel: 'MacroCosmos',
    overview:
      'Backend for CarbonTokens, a cryptocurrency marketplace for carbon credits, built with a small startup team in Bangalore.',
    problem:
      'A marketplace handling user accounts and token data needs authentication and data protection from day one, plus a schema that stays fast and consistent as it grows.',
    did: [
      'Collaborated with the team to lead web development of the marketplace, focusing on smooth functionality and user experience.',
      'Developed secure, scalable RESTful APIs in Node.js and Express.js, following best practices for authentication and data protection.',
      'Designed and integrated an optimised MySQL schema for data integrity, performance and scalability.',
      'Debugged and tested with SQL Workbench, VS Code and Postman, collaborating through Git.',
    ],
    outcomes: ['Authenticated, protected REST APIs', 'Optimised relational schema', 'Tested API surface (Postman)'],
    stack: ['Node.js', 'Express.js', 'MySQL', 'Postman', 'Git'],
    ai: 'Every AI feature still ships behind an authenticated API and a well-modelled database. This is the foundation work.',
  },
  {
    title: 'Unified API Layer',
    accent: 'sky',
    kind: 'CAMS · Production',
    description: 'GraphQL + gRPC integration layer dispatching 90+ APIs dynamically by type.',
    result: '90+ APIs behind one layer',
    visual: 'orbit',
    span: 4,
    role: 'Software Development Engineer',
    timeline: 'Jul 2024 – Present',
    org: 'CAMS · API Modernization',
    overview:
      'An integration layer that puts 90+ backend APIs behind GraphQL and gRPC, routing each request dynamically by API type.',
    problem:
      'Many backend APIs with different types and contracts made integration slow and error-prone. Consumers needed one consistent interface with dependable error handling.',
    did: [
      'Designed the integration layer with GraphQL and gRPC, managing 90+ APIs dynamically by type.',
      'Built robust exception handling so failures surface cleanly instead of cascading.',
      'Defined and maintained gRPC APIs with Swagger, giving every team a clear specification to integrate against.',
    ],
    outcomes: ['90+ APIs unified', 'Clear Swagger-documented contracts', 'Consistent error handling'],
    stack: ['GraphQL', 'gRPC', 'Swagger', 'Microservices'],
    ai: 'Routing a request to the right handler by type, with schemas and failure handling, is exactly how an agent dispatches tool calls.',
  },
  {
    title: 'API Rationalization',
    accent: 'amber',
    kind: 'CAMS · Platform',
    description: 'De-duplicated overlapping endpoints and decommissioned redundant APIs across the org.',
    result: 'Leaner, standardised API ecosystem',
    visual: 'dedupe',
    span: 4,
    role: 'Software Development Engineer',
    timeline: 'Jul 2024 – Present',
    org: 'CAMS · API Rationalization',
    overview:
      'An organisation-wide process to standardise and optimise APIs at CAMS: find overlaps, consolidate, and retire what is no longer needed.',
    problem:
      'Over time the API estate had collected overlapping, redundant and underused endpoints, which hurt consistency, maintainability and scalability.',
    did: [
      'Designed and implemented a comprehensive API rationalization process.',
      'Ran in-depth analysis and de-duplication to identify overlaps, redundancies and underutilised endpoints.',
      'Enabled consolidation and systematic decommissioning of redundant APIs.',
      'Aligned the resulting ecosystem with organisational standards and long-term scalability goals.',
    ],
    outcomes: ['Redundant endpoints consolidated', 'Improved consistency & maintainability', 'Standards-aligned API surface'],
    stack: ['API design', 'Analysis', 'Governance', 'Microservices'],
    ai: 'Auditing a large surface, finding duplicates and consolidating is the same discipline as curating clean tools and datasets for models.',
  },
  {
    title: 'Test-first Microservices',
    accent: 'coral',
    kind: 'CAMS · Quality',
    description: 'Unit and functional suites at 100% coverage, with Swagger-defined gRPC contracts.',
    result: '100% test coverage',
    visual: 'tests',
    span: 5,
    role: 'Software Development Engineer',
    timeline: 'Jul 2024 – Present',
    org: 'CAMS · API Modernization',
    overview:
      'The test suites behind the modernised integration layer: unit and functional tests that keep the microservices reliable as they change.',
    problem:
      'An integration layer that fronts 90+ APIs is only as trustworthy as its tests. One regression can break many consumers.',
    did: [
      'Developed unit tests (UTs) and functional tests (FTs) reaching 100% coverage.',
      'Kept gRPC contracts specified in Swagger so tests and consumers share one source of truth.',
      'Used the suites to keep the microservices reliable through ongoing changes.',
    ],
    outcomes: ['100% UT & FT coverage', 'Contract-first gRPC APIs', 'Reliable microservices'],
    stack: ['Unit tests', 'Functional tests', 'gRPC', 'Swagger'],
    ai: 'Writing evals for model behaviour takes the same rigour: define expected behaviour, cover the edge cases, and gate every change on it.',
  },
  {
    title: 'StockMarket Simulator',
    accent: 'pink',
    kind: "KodeinKGP Hackathon '22",
    description: 'MERN app simulating a live market with interactive trading and dynamic charts.',
    result: 'Full-stack build in a hackathon',
    visual: 'chart',
    span: 3,
    role: 'Full-stack Developer',
    timeline: 'Oct 2022',
    org: 'KodeinKGP Hackathon · IIT Kharagpur',
    link: 'https://github.com/Pekalavandana',
    linkLabel: 'GitHub',
    overview: 'A full-stack web app that shows how a real stock market works, built for the KodeinKGP Hackathon 2022.',
    problem: 'Market mechanics are hard to picture from text alone. The goal was a hands-on, visual simulation.',
    did: [
      'Developed a full-stack application on the MERN stack (MongoDB, Express, React, Node.js).',
      'Implemented multiple interactive pages that simulate a realistic trading experience.',
      'Presented market data through dynamic graphs and visualisations to make trends easy to read.',
    ],
    outcomes: ['End-to-end MERN app', 'Interactive trading flows', 'Live data visualisation'],
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Charts'],
    ai: 'Turning raw time-series data into something people can understand is core to building useful data and AI products.',
  },
]

export const skills = [
  {
    group: 'AI / Data',
    accent: 'coral',
    items: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Jupyter', 'MATLAB'],
  },
  {
    group: 'Languages',
    accent: 'violet',
    items: ['Python', 'C++', 'Java', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    group: 'Backend & APIs',
    accent: 'sky',
    items: ['Spring Boot', 'Node.js', 'Express.js', 'GraphQL', 'gRPC', 'REST', 'Swagger', 'Drools', 'Maven'],
  },
  {
    group: 'Databases',
    accent: 'teal',
    items: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    group: 'Frontend',
    accent: 'pink',
    items: ['React.js', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    group: 'Tools & DevOps',
    accent: 'amber',
    items: ['Docker', 'Git', 'GitLab', 'Postman', 'Excel'],
  },
  {
    group: 'Engineering / Simulation',
    accent: 'violet',
    items: ['SolidWorks', 'ANSYS', 'Abaqus'],
  },
]

export const achievements = [
  {
    metric: 'AIR 366',
    title: 'JEE Mains Paper-2 (B.Arch/B.Planning) 2019',
    text: 'Among 1.8+ lakh candidates.',
  },
  {
    metric: 'Rank 17',
    title: 'CodeChef Starters 37 (Div 3)',
    text: 'Global rank, with a peak rating of 1620.',
  },
  {
    metric: '₹4K',
    title: 'Hackathon prize, Density',
    text: 'Cash prize at a hackathon organized by Density, a crypto futures exchange.',
  },
]

export const education = [
  {
    school: 'Indian Institute of Technology Kharagpur',
    degree: 'B.Tech + M.Tech Dual Degree (5 yrs), Mechanical & Manufacturing Science Engineering',
    period: '2019 – 2024',
    score: 'GPA 7.64 / 10',
  },
  {
    school: 'Sri Chaitanya Junior College',
    degree: 'Intermediate, State Board',
    period: '2019',
    score: 'GPA 9.94 / 10',
  },
  {
    school: 'Sri Chaitanya Techno School',
    degree: 'Secondary, State Board',
    period: '2017',
    score: 'GPA 9.8 / 10',
  },
]
