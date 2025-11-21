export const personalData = {
  name: "Sarowar Alam",
  title: "Full Stack Web Developer",
  location: "Guwahati, Assam, India",
  email: "alamsarowar@gmail.com",
  phone: "+91-8638733589",
  linkedin: "https://linkedin.com/in/sarowar-alam-a38395134",
  github: "https://github.com/SaroWebs",
  summary:
    "Full Stack Developer with 10+ years of expertise in scalable e-commerce platforms and Progressive Web Applications. Currently delivering robust solutions at Vasp Technologies Pvt. Ltd.",
};

export const experience = [
  {
    company: "Vasp Technologies Pvt. Ltd.",
    position: "Full Stack Developer",
    period: "Sep 2022 - Present",
    duration: "3.5+ years",
    highlights: [
      "Architected scalable e-commerce platforms using Laravel, React.js, and PWA technologies",
      "Enhanced user experience through modern UI/UX practices and Tailwind CSS implementation",
      "Led collaborative development efforts resulting in high-quality digital solutions",
      "Managed database architecture and cloud hosting infrastructure",
      "Contributed to native application development initiatives",
    ],
    technologies: ["Laravel", "React.js", "PWA", "Tailwind CSS", "MySQL", "AWS"],
  },
  {
    company: "Various Organizations",
    position: "Senior Web Developer",
    period: "2014 - 2022",
    duration: "8 years",
    highlights: [
      "Developed 50+ production-ready web applications for diverse industry clients",
      "Established database management systems and cloud deployment pipelines",
      "Built custom CMS platforms and RESTful API integrations",
      "Mentored junior developers and implemented coding standards",
    ],
    technologies: ["PHP", "JavaScript", "MySQL", "Git", "cPanel"],
  },
];

export const projects = [
  {
    title: "Label Gayatri- Ecommerce Platform",
    description:
      "Pre-production e-commerce platform for Label Gayatri featuring advanced product management, inventory tracking, and optimized checkout experience.",
    github: "https://github.com/SaroWebs/lg-react",
    demo: "https://pre.labelgayatri.in",
    technologies: ["React", "Laravel", "MySQL", "PWA", "Tailwind CSS"],
    features: [
      "Advanced product catalog",
      "Real-time inventory tracking",
      "Optimized checkout flow",
      "Admin dashboard",
      "Mobile-first responsive design",
    ],
    image: "/images/projects/lg.png",
    caseStudy: {
      problem:
        "Label Gayatri needed a scalable e-commerce solution to handle growing product catalog and improve customer experience across devices.",
      solution:
        "Developed a full-stack e-commerce platform with React frontend and Laravel backend, featuring real-time inventory management, optimized performance, and seamless mobile experience.",
      impact:
        "Improved page load times by 60%, increased mobile conversions by 35%, and streamlined inventory management operations.",
      role:
        "Led full-stack development, implemented PWA features for offline capability, and optimized database queries for better performance.",
      techStack: ["React", "Laravel", "MySQL", "Redis", "PWA", "Tailwind CSS", "AWS"],
    },
  },
  {
    title: "Nahar Organics E-commerce Platform",
    description:
      "Comprehensive e-commerce solution for organic products featuring advanced product categorization, seasonal availability, and customer loyalty programs.",
    github: "https://github.com/SaroWebs/nahar-organics",
    demo: "https://www.naharorganics.com",
    technologies: ["React", "Laravel", "MySQL", "PWA", "Stripe"],
    features: [
      "Organic product catalog",
      "Seasonal availability tracking",
      "Customer loyalty system",
      "Subscription management",
      "Multi-vendor support",
    ],
    image: "/images/projects/nah.png",
    caseStudy: {
      problem:
        "Nahar Organics needed a robust e-commerce platform to showcase their organic product range and manage seasonal availability with customer subscriptions.",
      solution:
        "Built a comprehensive e-commerce platform with Laravel backend API, React frontend, integrated payment processing, and automated subscription management.",
      impact:
        "Achieved 95% uptime, increased online sales by 45%, and reduced manual order processing by 70%.",
      role:
        "Architected full-stack solution, implemented secure payment processing, and developed automated inventory management systems.",
      techStack: ["React", "Laravel", "MySQL", "Redis", "PWA", "Stripe API", "AWS"],
    },
  },
  {
    title: "Enterprise Management Systems",
    description:
      "Comprehensive enterprise solutions combining School ERP and Logistics CMS for educational institutions and supply chain companies, featuring real-time tracking, automated workflows, and multi-tenant architecture.",
    technologies: ["React", "Laravel", "MySQL", "PWA", "Google Maps API", "Socket.io"],
    isCompanyProjects:1,
    features: [
      "Multi-tenant enterprise architecture",
      "Real-time data synchronization",
      "Role-based access control",
      "Automated workflow management",
      "Advanced analytics and reporting",
      "Cross-platform mobile support",
      "Integration APIs for third-party services",
    ],
    image: "/images/projects/tt.png",
    caseStudy: {
      problem:
        "Educational institutions and logistics companies struggled with manual processes, scattered data management, lack of real-time visibility, and inefficient resource utilization across multiple locations.",
      solution:
        "Developed unified enterprise management platforms with role-based access, real-time synchronization, automated workflows, and advanced analytics for both educational institutions and logistics operations.",
      impact:
        "Reduced operational overhead by 60%, improved resource utilization by 45%, enhanced stakeholder communication efficiency by 75%, and achieved 99.5% system uptime across all deployments.",
      role:
        "Architected multi-tenant enterprise solutions, implemented real-time tracking systems, designed scalable database architecture, and developed comprehensive APIs for third-party integrations.",
      techStack: ["React", "Laravel", "MySQL", "Redis", "PWA", "Google Maps API", "Socket.io", "AWS", "Docker"],
    },
  },
  {
    title: "NGO & Business Landing Websites",
    description:
      "Professional landing websites for various NGOs and businesses, featuring responsive design, donation systems, and content management capabilities.",
    technologies: ["React", "Laravel", "MySQL", "PWA", "WordPress"],
    features: [
      "Responsive website design",
      "Donation and payment integration",
      "Event management system",
      "Content management capabilities",
      "SEO optimization",
      "Multi-language support",
      "Contact and inquiry forms",
    ],
    image: "/images/projects/cb-b.png",
    caseStudy: {
      problem:
        "NGOs and businesses needed professional web presence to showcase their services, accept donations, and engage with their communities effectively.",
      solution:
        "Developed multiple responsive websites with integrated donation systems, event management, and content management features tailored to each organization's needs.",
      impact:
        "Increased online visibility by 150%, improved donation collection by 200%, and enhanced community engagement across all platforms.",
      role:
        "Designed and developed each website, implemented secure payment processing, and ensured optimal performance across all devices.",
      techStack: ["React", "Laravel", "MySQL", "Redis", "PWA", "Stripe", "AWS", "CDN"],
    },
  },
];

export const skills = {
  frontend: [
    "React.js",
    "Next.js",
    "JavaScript (ES6+)",
    "TypeScript",
    "Tailwind CSS",
    "HTML5",
    "PWA",
  ],
  backend: ["PHP", "Laravel", "RESTful APIs", "MySQL", "PostgreSQL", "Database Design"],
  tools: ["Git/GitHub", "Vercel", "AWS", "Laravel Forge", "cPanel", "VS Code"],
  other: ["E-commerce Development", "Native Apps", "Team Leadership", "Code Reviews"],
};

export type ExperienceItem = (typeof experience)[number];
export type ProjectItem = (typeof projects)[number];

export const siteCopy = {
  hero: {
    badge: "10+ Years in Full Stack Engineering",
    mission:
      "Building performant PWAs, scalable commerce, and resilient APIs for ambitious teams.",
    scrollHint: "Scroll to explore",
  },
  about: {
    heading: "A decade crafting resilient web experiences.",
    paragraphs: [
      "My focus is pairing elegant interfaces with robust Laravel and React foundations—shaping PWAs that install fast, remain reliable offline, and scale with demand.",
      "I lean into data-informed decisions, champion accessibility, and mentor teams on code quality, CI/CD automation, and observability.",
    ],
    storyPoints: [
      {
        year: "2014 - 2017",
        title: "Foundations in PHP & Laravel",
        detail:
          "Led custom CMS builds and e-commerce deployments for SMEs, pairing Laravel backends with performant frontends.",
      },
      {
        year: "2018 - 2020",
        title: "Scaling Progressive Web Apps",
        detail:
          "Adopted React and service workers to modernize retail experiences, shipping installable PWAs with offline-first workflows.",
      },
      {
        year: "2021 - 2024",
        title: "Full Stack Leadership at Vasp",
        detail:
          "Guided cross-functional squads delivering marketplace platforms, improving conversion and operational efficiency.",
      },
    ],
  },
  projects: {
    label: "Featured Projects",
    heading: "Proven impact across e-commerce, education, and logistics.",
    description:
      "From scalable e-commerce platforms to comprehensive ERP solutions, each project delivers measurable business outcomes and operational efficiency.",
    cta: "View All Projects",
    pageIntro:
      "Each engagement focused on measurable impact: faster load times, leaner operations, and enhanced user experiences across diverse industries.",
  },
  experience: {
    heading: "A career spanning 10+ years of shipping quality software.",
  },
  skills: {
    heading: "The toolkit powering performant experiences.",
    description: "From Laravel APIs to modern React frontends and DevOps automation.",
  },
  contact: {
    heading: "Let’s build high-performing experiences together.",
    body:
      "I partner with product teams to design dependable PWAs, modernize Laravel stacks, and scale e-commerce platforms. Send a message and I'll respond within one business day.",
    stats: [
      { label: "Production apps delivered", value: "50+" },
      { label: "Client deployments", value: "20+" },
      { label: "Years in full stack", value: "10+" },
    ],
  },
  aboutPage: {
    heading: "Crafting resilient web platforms since 2014.",
    intro:
      "I obsess over seamless buying journeys, measurable performance gains, and well-instrumented APIs. Whether mentoring engineers or pairing with designers, I bring a pragmatic approach grounded in data and user empathy.",
    philosophy:
      "My philosophy: build iteratively, automate observability, and document playbooks so teams can scale sustainably.",
    milestones: [
      {
        year: "2014",
        title: "First production deployments",
        description:
          "Launched bespoke CMS implementations for regional retailers, honing PHP fundamentals and client collaboration.",
      },
      {
        year: "2018",
        title: "Adopting React + PWA tooling",
        description:
          "Shifted to component-driven architectures, service workers, and API-first commerce to support omnichannel experiences.",
      },
      {
        year: "2022",
        title: "Joining Vasp Technologies",
        description:
          "Leading full-stack initiatives, optimizing marketplaces, and orchestrating Laravel deployments on AWS.",
      },
    ],
  },
  projectsPage: {
    heading: "Case studies from retail ops to secure platforms.",
    body:
      "Each engagement focused on measurable impact: faster load times, leaner operations, or stronger security. Filter by technology or search by name to dive deeper.",
    labels: {
      problem: "Problem",
      solution: "Solution",
      impact: "Impact",
      role: "Role & Tech",
    },
  },
  contactPage: {
    heading: "Ready to collaborate?",
    body:
      "I'm currently partnering with teams on Laravel modernization, React migrations, and PWA upgrades. Drop a note describing timelines, goals, and KPIs—happy to schedule a discovery call.",
  },
  notFound: {
    heading: "The page you're looking for moved or never existed.",
    body: "Try heading back to the homepage to explore Sarowar's work.",
  },
  error: {
    heading: "Something went wrong.",
    body: "Please refresh the page or return home while we investigate.",
  },
};
