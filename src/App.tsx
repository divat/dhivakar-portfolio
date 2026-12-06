import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Boxes,
  Cable,
  ChevronDown,
  ChevronUp,
  Code2,
  Database,
  Download,
  GitBranch,
  Mail,
  Moon,
  Network,
  Phone,
  Sun,
  Users,
  Workflow,
} from 'lucide-react'
import {
  SiApachekafka,
  SiDocker,
  SiSpring,
  SiSpringboot,
} from 'react-icons/si'

import {
  FaJava,
  FaLinkedin,
  FaGithub,
} from 'react-icons/fa'

import './App.css'

const navigation = [
  'Home',
  'About',
  'Experience',
  'Projects',
  'Services',
  'Insights',
  'Contact',
]

const skills = [
  'Java & JEE',
  'Spring Framework',
  'Spring Boot',
  'REST API Development',
  'Microservices',
  'Service-Oriented Architecture',
  'Distributed Systems',
  'RDBMS & SQL',
  'System Design',
  'Enterprise Integration',
  'Docker & Kubernetes',
  'Technical Leadership',
  'Kafka',
]

const skillIcons = [
  FaJava,
  SiSpring,
  SiSpringboot,
  Code2,
  Boxes,
  Network,
  GitBranch,
  Database,
  Workflow,
  Cable,
  SiDocker,
  Users,
  SiApachekafka,
]

const experience = [
  {
    company: 'Photon Interactive Pvt Ltd',
    role: 'Technical Lead',
    duration: 'February 2025 – July 2025',
    project: 'Enterprise Banking API Integration Platform',
    description:
      'Developed backend REST APIs and integration components for enterprise banking applications, supporting secure communication between digital channels, payment partners and internal banking systems.',
    responsibilities: [
      'Developed the Front Controller component for request validation and the Core components for request transformation and routing.',
      'Contributed to API development and integration across banking capabilities, including account management, customer onboarding, payments and loan services.',
      'Worked with the WSO2-managed API gateway layer and collaborated with business and technical stakeholders on integration requirements.',
      'Provided technical guidance, coordinated implementation activities and communicated delivery progress while remaining hands-on with development.',
    ],
    technologies: [
      'Java 17',
      'Spring Boot 3.x',
      'Oracle',
      'REST APIs',
      'WSO2 API Gateway',
      'JWT',
      'SOA',
    ],
  },
  {
    company: 'Mindgate Solutions Pvt Ltd',
    role: 'Senior Software Developer',
    duration: 'February 2024 – November 2024',
    project: 'Corporate Banking Payment Services',
    description:
      'Engineered corporate banking payment services supporting single transfers, bulk payments and payroll processing, integrated with core banking systems.',
    responsibilities: [
      'Developed payment services supporting single, bulk and payroll transactions.',
      'Designed and optimized batch processing for payroll and bulk transactions.',
      'Investigated production incidents, authentication issues and transaction-processing bottlenecks.',
      'Worked with banking teams to improve troubleshooting and operational reliability.',
    ],
    technologies: [
      'Java 8',
      'Spring Boot',
      'Spring Data JPA',
      'SQL Server',
      'Batch Processing',
      'Docker',
    ],
  },
  {
    company: 'Kyyba India Pvt Ltd',
    role: 'Technical Lead | Solution Architect',
    duration: 'October 2018 – September 2023',
    project: 'BEACON Eligibility System',
    description:
      'Contributed to the enhancement and modernization of a government benefits management application supporting SNAP, cash assistance and workforce training programs.',
    responsibilities: [
      'Developed RESTful services and batch processes for beneficiary and benefits-management workflows.',
      'Modernized legacy UI components using the Webix JavaScript framework.',
      'Implemented automated beneficiary notices and reporting workflows using JasperReports.',
      'Supported application enhancements and production stability.',
    ],
    technologies: [
      'Java 8',
      'Spring Boot',
      'Hibernate',
      'Oracle',
      'Webix',
      'JasperReports',
    ],
  },
  {
    company: 'CodeMantra Pvt Ltd',
    role: 'Senior Software Developer',
    duration: 'November 2016 – October 2018',
    project: 'Journals & Communication Hub',
    description:
      'Developed backend services for a publishing platform supporting journal-related queries and communication workflows.',
    responsibilities: [
      'Developed Spring Boot microservices for journal query management.',
      'Worked with PostgreSQL-backed application services.',
      'Resolved production issues and supported application stability and SLA commitments.',
    ],
    technologies: ['Java 7', 'Spring Boot', 'Microservices', 'PostgreSQL'],
  },
  {
    company: 'Optisol Business Solutions',
    role: 'Software Engineer',
    duration: 'October 2014 – August 2015',
    project: 'Enterprise Application Development',
    description:
      'Developed Java-based enterprise applications, working on server-side functionality, JSP interfaces and relational database integration.',
    responsibilities: [
      'Contributed to Java application development and server-side functionality.',
      'Worked with JSP-based web interfaces and MySQL data persistence.',
    ],
    technologies: ['Java', 'JSP', 'MySQL'],
    earlier: true,
  },
  {
    company: 'Quatris Technologies',
    role: 'Associate Software Engineer',
    duration: 'November 2013 – June 2014',
    project: 'Java Web Applications',
    description:
      'Contributed to Java-based web application development and reporting solutions, building foundational experience in enterprise software engineering.',
    responsibilities: [
      'Contributed to Java web application development.',
      'Worked on application reporting functionality.',
    ],
    technologies: ['Java', 'Web Applications', 'Reporting'],
    earlier: true,
  },
  {
    company: 'Tenth Planet Technologies',
    role: 'Open Source Developer',
    duration: 'January 2011 – August 2012',
    project: 'Open Source & Enterprise Applications',
    description:
      'Started my software development career by building open-source solutions and working on early enterprise application development.',
    responsibilities: [
      'Contributed to open-source software development.',
      'Built foundational experience in application development.',
    ],
    technologies: ['Java', 'Open Source Development'],
    earlier: true,
  },
]

const domains = [
  {
    number: '01',
    title: 'Corporate Banking',
    description:
      'Enterprise banking systems, API integration and transaction-oriented business workflows.',
    areas: [
      'Enterprise Banking API Integration',
      'Authentication and request validation',
      'Transaction workflows',
      'Downstream banking integrations',
      'Service-Oriented Architecture',
    ],
  },
  {
    number: '02',
    title: 'Health & Human Services',
    description:
      'Government and public-service applications supporting welfare, benefits and workforce administration.',
    areas: [
      'Public Welfare and Benefits Management',
      'Supplemental Nutrition Assistance Program (SNAP)',
      'Cash Assistance and Benefits Administration',
      'Workforce Training Programs',
      'Beneficiary Management',
    ],
  },
  {
    number: '03',
    title: 'Product Development',
    description:
      'Enterprise and product-oriented application development focused on business requirements and workflows.',
    areas: [
      'Product-oriented application development',
      'Enterprise application development',
      'Backend services and API integration',
      'Business requirement analysis',
      'Application modernization',
    ],
  },
  {
    number: '04',
    title: 'Content Management Systems',
    description:
      'Content-centric applications supporting journal management and publishing operations.',
    areas: [
      'Journal management',
      'Publishing workflows',
      'Journal queries',
      'Communication management',
      'Content management systems',
    ],
  },
]

const projects = [
  {
    number: '01',
    category: 'PERSONAL PRODUCT',
    status: 'In development',
    title: 'Expense & Budget Management Platform',
    description:
      'A personal finance application designed to help users record expenses, organize spending and manage category-based budgets.',
    problem:
      'Individuals need visibility into their spending patterns and a way to understand whether actual expenditure aligns with planned budgets.',
    scope: [
      'Expense management',
      'Expense category management',
      'Category-based budget definition',
      'Budget tracking',
      'Foundation for future financial insights',
    ],
    architecture:
      'A Java and Spring-based backend organized into application modules, with a planned evolution toward independently deployable services as the product grows.',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'PostgreSQL',
      'Docker',
    ],
    note:
      'Currently in development. Kafka, distributed transaction patterns and AI-powered financial insights are future roadmap items.',
  },
  {
    number: '02',
    category: 'PLANNED APPLICATION',
    status: 'Planned',
    title: 'Product & Inventory Management Platform',
    description:
      'A product-oriented application concept covering product catalogue management, inventory operations and order-processing workflows.',
    problem:
      'Business applications managing products and inventory require reliable APIs, consistent data management and coordination between business operations.',
    scope: [
      'Product catalogue management',
      'Product lifecycle management',
      'Inventory availability and stock operations',
      'Order-processing workflows',
      'Secure REST APIs and integrations',
    ],
    architecture:
      'A planned Java and Spring backend focused on API design, data consistency, security and the evolution of service boundaries.',
    technologies: [
      'Java',
      'Spring Boot',
      'REST APIs',
      'Relational Database',
    ],
    note:
      'Planned portfolio project. Features and architecture will be validated during implementation.',
  },
  {
    number: '03',
    category: 'CORPORATE BANKING',
    status: 'Professional case study',
    title: 'Enterprise Banking API Integration Platform',
    description:
      'An anonymized SOA-based integration platform designed to authenticate, validate, transform and route API requests to downstream banking systems.',
    problem:
      'Banking channels and downstream systems required a controlled integration layer to handle authentication and service-specific request processing.',
    scope: [
      'Front Controller request validation',
      'Core component development',
      'Request transformation',
      'Downstream banking service routing',
      'Integration with the WSO2-managed gateway layer',
    ],
    architecture:
      'The described flow used a physical load balancer, WSO2 authentication, a subsequent load-balancing hop, Front Controller validation and Core transformation and routing. The application was deployed on traditional on-premises servers.',
    technologies: [
      'Java 17',
      'Spring Boot 3.x',
      'Oracle',
      'WSO2 Integration',
      'SOA',
    ],
    note:
      'Professional experience case study. The WSO2 gateway was managed by a separate team; my implementation scope was the Front Controller and Core components. Confidential details are intentionally excluded.',
  },
]

const services = [
  {
    number: '01',
    title: 'Backend Application Development',
    description:
      'Design and develop Java-based backend applications, business logic, persistence layers and maintainable service components.',
  },
  {
    number: '02',
    title: 'REST API & Enterprise Integration',
    description:
      'Build REST APIs and integrate enterprise applications with internal and external systems using clear contracts and structured integration flows.',
  },
  {
    number: '03',
    title: 'System Design & Solution Architecture',
    description:
      'Translate business requirements into technical designs, component responsibilities, service boundaries and architecture decisions.',
  },
  {
    number: '04',
    title: 'Technical Leadership',
    description:
      'Support requirements discussions, stakeholder collaboration, implementation guidance, technical problem-solving and delivery coordination while remaining hands-on.',
  },
  {
    number: '05',
    title: 'Application Modernization',
    description:
      'Evaluate existing application structures and plan incremental improvements to maintainability, integration and deployment architecture.',
  },
  {
    number: '06',
    title: 'Cloud-Native Engineering',
    description:
      'Apply containerization, orchestration and deployment practices using technologies such as Docker and Kubernetes.',
  },
  {
    number: '07',
    title: 'Generative AI Integration',
    description:
      'Developing expertise in integrating LLM-powered capabilities, RAG and AI-assisted workflows into enterprise backend applications.',
  },
]

const insights = [
  {
    category: 'JAVA & SPRING BOOT',
    description:
      'Java development, Spring Boot, persistence, REST API engineering and backend performance.',
  },
  {
    category: 'SYSTEM DESIGN & ARCHITECTURE',
    description:
      'Requirements decomposition, architecture trade-offs, enterprise application design, scalability and reliability.',
  },
  {
    category: 'MICROSERVICES & DISTRIBUTED SYSTEMS',
    description:
      'Service communication, data consistency, resilience patterns, distributed transactions and event-driven architecture.',
  },
  {
    category: 'CLOUD-NATIVE ENGINEERING',
    description:
      'Docker, Kubernetes, deployment architecture and container orchestration.',
  },
  {
    category: 'EVENT-DRIVEN SYSTEMS',
    description:
      'Apache Kafka, messaging fundamentals, asynchronous communication and event-driven design.',
  },
  {
    category: 'GENERATIVE AI',
    description:
      'LLM integration, Retrieval-Augmented Generation, MCP, AI agents and enterprise AI workflows.',
  },
]

const publishedArticles = [
  {
    category: 'JAVA & SPRING BOOT',
    title:
      'API Versioning Explained: Why It Exists, How It Works, and How to Implement It with Spring Boot 4 : Spring Framework 7',
    platform: 'LinkedIn',
    url: 'https://lnkd.in/p/ge4Y-Sc3',
  },
  {
    category: 'MICROSERVICES & INFRASTRUCTURE',
    title: 'Building a Docker-Based Microservices Load Balancer with Nginx',
    platform: 'LinkedIn',
    url: 'https://lnkd.in/p/gKQcvnbE',
  },
  {
    category: 'JAVA & SPRING BOOT',
    title:
      'Beyond @Transactional: Understanding ACID, Isolation Levels & Locking in Spring Boot Through Real-World Examples',
    platform: 'LinkedIn',
    url: 'https://lnkd.in/p/g9XtiCy7',
  },
  {
    category: 'JAVA & SPRING BOOT',
    title:
      'What happens when a database transaction fails halfway through a critical business operation?',
    platform: 'LinkedIn',
    url: 'https://lnkd.in/p/g6akgX-4',
  },
  {
    category: 'JAVA & SPRING BOOT',
    title:
      "I've developed this simple CRUD demo project to brush up my skills with templating engine and how it interacts with Spring to handle the view layer at runtime to render the page.",
    platform: 'LinkedIn',
    url: 'https://lnkd.in/gB_BvgXx',
  },
  {
    category: 'GENERATIVE AI',
    title:
      "🚀 Prompt Engineering: Why Your AI Isn’t Magic Until You Guide It Right",
    platform: 'LinkedIn',
    url: 'https://lnkd.in/p/gMP_2HVj',
  },
  {
    category: 'SECURITY & BACKEND FUNDAMENTALS',
    title: 'Demystifying Hashing, HMAC, and Encryption for Backend Devs',
    platform: 'LinkedIn',
    url: 'https://lnkd.in/p/ghuNvv-E',
  },
  {
    category: 'GENERATIVE AI',
    title: '🚀 Superintelligence vs AI: A Story to Clear the Confusion',
    platform: 'LinkedIn',
    url: 'https://lnkd.in/p/gmW56et6',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('portfolio-theme')

    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  })

  const [showEarlierExperience, setShowEarlierExperience] = useState(false)
  const [expandedProjects, setExpandedProjects] = useState<string[]>([])
  const [showAllInsights, setShowAllInsights] = useState(false)
  const [showAllArticles, setShowAllArticles] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleProject = (projectNumber: string) => {
    setExpandedProjects((current) =>
      current.includes(projectNumber)
        ? current.filter((number) => number !== projectNumber)
        : [...current, projectNumber],
    )
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home">
          <span className="brand-mark">D</span>
          <span>
            Dhivakar Thiyagarajan<span className="accent">.</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          className={menuOpen ? 'main-nav is-open' : 'main-nav'}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          
        </nav>

        <button
          className="theme-toggle"
          type="button"
          onClick={() =>
            setTheme((current) =>
              current === 'light' ? 'dark' : 'light',
            )
          }
          aria-label={
            theme === 'light'
              ? 'Switch to dark mode'
              : 'Switch to light mode'
          }
          aria-pressed={theme === 'dark'}
          title={
            theme === 'light'
              ? 'Switch to dark mode'
              : 'Switch to light mode'
          }
        >
          <span className="theme-toggle-track">
            <span className="theme-toggle-thumb">
              {theme === 'light' ? (
                <Moon size={13} />
              ) : (
                <Sun size={13} />
              )}
            </span>
          </span>
        </button>

        <a className="header-cta" href="#contact">
          Let&apos;s talk ↗
        </a>
      </header>

      <main>
        {/* HOME */}
        <section className="hero section-wrap" id="home">
          <div>
            <p className="eyebrow">
              <i /> BACKEND ENGINEERING · ARCHITECTURE · LEADERSHIP
            </p>

            <h1>
              Engineering reliable systems for <em>real business problems.</em>
            </h1>

            <p className="role">
              Senior Backend Engineer <b>·</b> Technical Lead <b>·</b> Solution
              Architect
            </p>

            <p className="intro">
              With 11+ years of experience in software engineering, I bring
              together hands-on backend development, system architecture and
              technical leadership to solve complex business problems.
            </p>

            <p className="support">
              I work across enterprise application development, backend
              engineering, system integration and business-driven solution
              architecture, helping transform complex requirements into
              scalable and reliable software solutions.
            </p>

            <div className="actions">
              <a className="btn primary" href="#experience">
                Explore my engineering experience <ArrowUpRight size={16} />
              </a>

              <a className="btn secondary" href="#contact">
                Discuss a software project
              </a>

              <a
                className="btn secondary"
                href="/assets/documents/Dhivakar-T-Resume.pdf"
                download="Dhivakar-T-Resume.pdf"
              >
                Download Resume <Download size={16} />
              </a>
            </div>

            <p className="footnote">
              Business understanding. Architectural thinking. Hands-on
              delivery.
            </p>
          </div>

          <aside className="hero-art">
            <div className="art-label">
              <span>ENGINEERING FOCUS</span>
              <span>01 / 04</span>
            </div>

            <div className="orbit">
              <div className="ring ring-a" />
              <div className="ring ring-b" />

              <div className="core hero-photo-frame">
                <img
                  src="/assets/images/Dhivakar_T.jpg"
                  alt="Portrait of Dhivakar Thiyagarajan"
                />
              </div>

              <b className="node n1">API</b>
              <b className="node n2">SYS</b>
              <b className="node n3">AI</b>
            </div>

            <div className="art-caption">
              <small>MY APPROACH</small>
              <h2>From business requirements to dependable software.</h2>
              <p>
                Connecting the why, the architecture and the implementation.
              </p>
            </div>

            <div className="art-bottom">
              <span>BACKEND ENGINEERING</span>
              <span>SOFTWARE ARCHITECTURE</span>
            </div>
          </aside>
        </section>

        <div className="capability-bar">
          <span>CORE CAPABILITIES</span>
          <strong>
            Backend Engineering <i>✳</i> System Design <i>✳</i> Enterprise
            Integration <i>✳</i> Technical Leadership
          </strong>
        </div>

        {/* ABOUT */}
        <section className="section section-wrap" id="about">
          <div className="section-head">
            <div>
              <p className="eyebrow">01 — ABOUT</p>
              <h2>
                Engineering with a <em>business perspective.</em>
              </h2>
            </div>
            <p>
              Combining business understanding, architectural thinking and
              hands-on engineering.
            </p>
          </div>

          <div className="about-grid">
            <div className="prose">
              <p>
                I am a software engineering professional with 11+ years of
                experience in backend development, enterprise application
                engineering and technical leadership. My experience spans
                designing and developing backend systems, building REST APIs,
                working with enterprise databases, integrating distributed
                services and translating business requirements into
                maintainable software solutions.
              </p>

              <p>
                I enjoy working across the engineering lifecycle — from
                understanding business requirements and defining technical
                solutions to implementation, troubleshooting, deployment and
                delivery. I collaborate directly with client stakeholders to
                gather and clarify requirements, guide implementation and
                communicate delivery progress.
              </p>

              <p>
                At the same time, I remain hands-on: developing features,
                designing components, reviewing technical approaches and
                solving engineering challenges. I aim to make architecture
                practical — grounded in business needs, delivery constraints
                and long-term maintainability.
              </p>

              <p>
                My domain exposure includes Corporate Banking, Health & Human
                Services, Product Development and Content Management Systems.
                These domains have helped me understand how business workflows
                shape application design and integration needs.
              </p>
            </div>

            <div className="principles">
              <p className="eyebrow">HOW I CONTRIBUTE</p>

              <article>
                <b>01</b>
                <div>
                  <h3>Understand the business</h3>
                  <p>
                    Requirements discussions, functional clarification and
                    stakeholder collaboration.
                  </p>
                </div>
              </article>

              <article>
                <b>02</b>
                <div>
                  <h3>Shape the solution</h3>
                  <p>
                    System design, component responsibilities, integration
                    patterns and technical direction.
                  </p>
                </div>
              </article>

              <article>
                <b>03</b>
                <div>
                  <h3>Build and deliver</h3>
                  <p>
                    Hands-on implementation, troubleshooting and delivery
                    coordination.
                  </p>
                </div>
              </article>
            </div>

            <div className="education-strip">
              <div>
                <p className="eyebrow">EDUCATION</p>
                <h3>B.Tech – Information Technology</h3>
                <p>Sakthi Mariamman Engineering College, Chennai, Tamil Nadu</p>
              </div>
              <span>2010</span>
            </div>
          </div>
        </section>

        {/* TECHNICAL EXPERTISE */}
        <section className="expertise">
          <div className="section-wrap section">
            <div className="section-head">
              <div>
                <p className="eyebrow">TECHNICAL EXPERTISE</p>
                <h2>
                  Building blocks for <em>enterprise software.</em>
                </h2>
              </div>
              <p>
                {/*A practical engineering toolkit shaped by enterprise
                application development, backend systems and integration.*/ }
              </p>
            </div>

            <div className="skills">
              {skills.map((skill, index) => {
                const SkillIcon = skillIcons[index]

                return (
                  <div key={skill} className="skill-item">
                    <SkillIcon size={21} aria-hidden="true" />
                    <b>{skill}</b>
                  </div>
                )
              })}
            </div>

            <div className="ai-focus">
              <span className="ai-symbol">✳</span>
              <div>
                <p className="eyebrow">EMERGING SPECIALIZATION</p>
                <h3>Generative AI in enterprise applications</h3>
                <p>
                  Building expertise in integrating LLM-powered capabilities,
                  Retrieval-Augmented Generation, MCP-based tool connectivity
                  and AI-assisted workflows into backend applications. This is
                  an evolving specialization, distinct from my established
                  backend engineering experience.
                </p>
              </div>
              <label>BUILDING EXPERTISE</label>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section section-wrap" id="experience">
          <div className="section-head">
            <div>
              <p className="eyebrow">02 — EXPERIENCE</p>
              <h2>
                Where engineering meets <em>delivery.</em>
              </h2>
            </div>
            <p>
              A professional journey across banking, financial services,
              government applications, publishing and enterprise product
              development.
            </p>
          </div>

          <div className="availability-note">
            <span className="availability-indicator" />
            <p>
              Currently open to Senior Backend Engineer, Technical Lead
              and Solution Architect opportunities.
            </p>
          </div>

          {/* Featured recent experience */}
          <article className="featured-experience">
            <div className="featured-exp-meta">
              <span className="featured-label">MOST RECENT EXPERIENCE</span>
              <span className="featured-date">FEB 2025 — JUL 2025</span>
            </div>

            <div className="featured-exp-content">
              <div className="featured-exp-heading">
                <div>
                  <p className="eyebrow">PHOTON INTERACTIVE PVT LTD</p>
                  <h3>Technical Lead</h3>
                  <span>Enterprise Banking API Integration Platform</span>
                </div>
                <span className="featured-exp-number">01</span>
              </div>

              <p className="featured-exp-summary">
                Developed backend REST APIs and integration components
                for enterprise banking applications, supporting secure
                communication between digital channels, payment partners
                and internal banking systems.
              </p>

              <ul className="featured-exp-points">
                <li>
                  Developed the Front Controller for request validation
                  and Core components for request transformation and routing.
                </li>
                <li>
                  Contributed to API integration across account management,
                  customer onboarding, payments and loan services.
                </li>
                <li>
                  Worked with the WSO2-managed API gateway layer and
                  collaborated with business and technical stakeholders.
                </li>
                <li>
                  Provided technical guidance and delivery coordination
                  while remaining hands-on with implementation.
                </li>
              </ul>

              <div className="tags">
                {experience[0].technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </article>

          {/* Banking architecture case study */}
          <div className="architecture-strip">
            <p className="eyebrow">BANKING PLATFORM — HIGH-LEVEL REQUEST FLOW</p>

            <div className="flow-steps">
              <span>Physical Load Balancer</span>
              <b>→</b>
              <span>WSO2 Authentication</span>
              <b>→</b>
              <span>Load Balancer</span>
              <b>→</b>
              <span>Front Controller</span>
              <b>→</b>
              <span>Core Transformation & Routing</span>
              <b>→</b>
              <span>Banking Systems</span>
            </div>

            <p className="flow-note">
              Simplified representation of the described integration flow.
              The WSO2 gateway was managed by a separate team. My implementation
              scope covered the Front Controller and Core components.
              Confidential implementation details are intentionally excluded.
            </p>
          </div>

          {/* Career timeline */}
          <div className="career-heading">
            <div>
              <p className="eyebrow">CAREER JOURNEY</p>
              <h3>Professional experience</h3>
            </div>
            <p>
              Experience across enterprise banking, payment processing,
              government services, publishing and application development.
            </p>
          </div>

          <div className="career-timeline">
            {experience
              .filter((_, index) => index < 3 || showEarlierExperience)
              .map((item, index) => (
                <article
                  className={`career-entry ${item.earlier ? 'career-entry-compact' : ''}`}
                  key={item.company}
                >
                  <div className="career-marker">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  </div>

                  <div className="career-card">
                    <div className="career-card-top">
                      <div>
                        <h4>{item.company}</h4>
                        <span className="career-role">{item.role}</span>
                      </div>
                      <span className="career-date">{item.duration}</span>
                    </div>

                    <div className="career-project">{item.project}</div>

                    <p className="career-description">{item.description}</p>

                    {item.responsibilities.length > 0 && (
                      <ul className="career-contributions">
                        {item.responsibilities.map((responsibility) => (
                          <li key={responsibility}>{responsibility}</li>
                        ))}
                      </ul>
                    )}

                    <div className="tags career-tags">
                      {item.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
          </div>

          <button
            className="expand-button"
            type="button"
            onClick={() => setShowEarlierExperience((current) => !current)}
            aria-expanded={showEarlierExperience}
          >
            {showEarlierExperience ? (
              <>
                Show less <ChevronUp size={16} />
              </>
            ) : (
              <>
                Show earlier experience <ChevronDown size={16} />
              </>
            )}
          </button>
        </section>

        {/* INDUSTRY DOMAINS */}
        <section className="domains">
          <div className="section section-wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">
                  INDUSTRY & BUSINESS DOMAIN EXPERIENCE
                </p>
                <h2>
                  Understanding the <em>problem space.</em>
                </h2>
              </div>
              <p>
                Business context helps shape requirements, data models,
                integration choices and software outcomes.
              </p>
            </div>

            <div className="domain-grid domain-grid-detailed">
              {domains.map((domain) => (
                <article key={domain.number}>
                  <small>{domain.number}</small>
                  <h3>{domain.title}</h3>
                  <p>{domain.description}</p>

                  <ul>
                    {domain.areas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section section-wrap" id="projects">
          <div className="section-head">
            <div>
              <p className="eyebrow">03 — SELECTED PROJECTS</p>
              <h2>
                Turning ideas into <em>working systems.</em>
              </h2>
            </div>
            <p>
              Personal product development and an anonymized professional
              engineering case study, with project status stated clearly.
            </p>
          </div>

          <div className="project-list project-list-detailed">
            {projects.map((project) => (
              <article key={project.number}>
                <b className="project-no">{project.number}</b>

                <div>
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <label>{project.status}</label>
                  </div>

                  <h3>{project.title}</h3>
                  <p className="project-summary">{project.description}</p>

                  <button
                    className="expand-button project-expand-button"
                    type="button"
                    onClick={() => toggleProject(project.number)}
                    aria-expanded={expandedProjects.includes(project.number)}
                  >
                    {expandedProjects.includes(project.number) ? (
                      <>
                        Hide technical details <ChevronUp size={16} />
                      </>
                    ) : (
                      <>
                        View technical details <ChevronDown size={16} />
                      </>
                    )}
                  </button>

                  {expandedProjects.includes(project.number) && (
                    <div className="project-expanded-content">
                      <div className="project-detail-grid">
                        <div>
                          <h4>Business problem</h4>
                          <p>{project.problem}</p>
                        </div>

                        <div>
                          <h4>Scope / responsibilities</h4>
                          <ul>
                            {project.scope.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="project-architecture">
                        <h4>Architecture & implementation</h4>
                        <p>{project.architecture}</p>
                      </div>

                      <div className="tags">
                        {project.technologies.map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>

                      <p className="status-note">{project.note}</p>
                    </div>
                  )}
                </div>

                <b className="project-arrow">↗</b>
              </article>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section className="services" id="services">
          <div className="section section-wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">04 — SERVICES</p>
                <h2>
                  Engineering support from <em>design to delivery.</em>
                </h2>
              </div>
              <p>
                Practical support for teams building, integrating or evolving
                business-critical software.
              </p>
            </div>

            <div className="service-grid service-grid-detailed">
              {services.map((service) => (
                <article key={service.number}>
                  <small>{service.number}</small>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>

            <p className="service-disclaimer">
              Generative AI integration is an emerging area of practice.
              Engagements in this area should be scoped to the specific
              capability and delivery requirements.
            </p>
          </div>
        </section>

        {/* INSIGHTS */}
        <section className="section section-wrap" id="insights">
          <div className="section-head">
            <div>
              <p className="eyebrow">05 — INSIGHTS</p>
              <h2>
                Learning, building and <em>sharing.</em>
              </h2>
            </div>
            <p>
              Technical subjects I explore through hands-on implementation,
              architecture discussions and professional learning.
            </p>
          </div>

          {/* Technical areas */}
          <div className="insights-grid">
            {insights
              .filter((_, index) => index < 3 || showAllInsights)
              .map((item) => (
                <article key={item.category}>
                  <small>{item.category}</small>
                  <h3>{item.description}</h3>
                </article>
              ))}
          </div>

          <button
            className="expand-button"
            type="button"
            onClick={() => setShowAllInsights((current) => !current)}
            aria-expanded={showAllInsights}
          >
            {showAllInsights ? (
              <>
                Show fewer topics <ChevronUp size={16} />
              </>
            ) : (
              <>
                Explore all technical topics <ChevronDown size={16} />
              </>
            )}
          </button>

          {/* Published articles */}
          <div className="published-articles">
            <div className="published-articles-heading">
              <div>
                <p className="eyebrow">PUBLISHED WORK</p>
                <h3>Articles & technical writing</h3>
              </div>
              <span>{publishedArticles.length} articles</span>
            </div>

            <div className="articles-grid">
              {publishedArticles
                .filter((_, index) => index < 4 || showAllArticles)
                .map((article) => (
                  <article key={article.url} className="article-card">
                    <small>{article.category}</small>
                    <h4>{article.title}</h4>

                    <div className="article-footer">
                      <span>{article.platform}</span>
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Read ${article.title} on LinkedIn`}
                      >
                        Read article <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </article>
                ))}
            </div>

            <button
              className="expand-button"
              type="button"
              onClick={() => setShowAllArticles((current) => !current)}
              aria-expanded={showAllArticles}
            >
              {showAllArticles ? (
                <>
                  Show fewer articles <ChevronUp size={16} />
                </>
              ) : (
                <>
                  View all {publishedArticles.length} articles
                  <ChevronDown size={16} />
                </>
              )}
            </button>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact" id="contact">
          <div className="section-wrap contact-inner">
            <div>
              <p className="eyebrow">06 — CONTACT</p>
              <h2>
                Have a challenge worth <em>solving?</em>
              </h2>
              <p>
                I am open to conversations about Senior Backend Engineer,
                Technical Lead and Solution Architect opportunities, as well
                as software development and architecture engagements.
              </p>
            </div>

            <div className="contact-links">
              <a
                className="btn primary"
                href="mailto:dhiva23@gmail.com?subject=Professional%20Opportunity"
              >
                Career opportunities <ArrowUpRight size={16} />
              </a>

              <a
                className="btn light-outline"
                href="mailto:dhiva23@gmail.com?subject=Software%20Project%20Enquiry"
              >
                Software project enquiry <ArrowUpRight size={16} />
              </a>

              <div className="contact-details">
                <p>
                  <Mail size={17} />
                  <a href="mailto:dhiva23@gmail.com">dhiva23@gmail.com</a>
                </p>

                <p>
                  <Phone size={17} />
                  <a href="tel:+919047544433">+91-9047544433</a>
                </p>
              </div>

              <div className="social-links">
                <a
                  href="https://www.linkedin.com/in/dhivakart/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <FaLinkedin size={21} />
                  LinkedIn
                </a>

                <a
                  href="https://github.com/divat/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                >
                  <FaGithub size={21} />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">D</span>
          <span>
            Dhivakar Thiyagarajan<span className="accent">.</span>
          </span>
        </a>

        <p>
          Thoughtful engineering. Practical architecture. Meaningful outcomes.
        </p>

        <span>© {new Date().getFullYear()} Dhivakar Thiyagarajan</span>
      </footer>
    </div>
  )
}

export default App