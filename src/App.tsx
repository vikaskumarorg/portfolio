import { useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, BriefcaseBusiness,
  Code2, Github, Linkedin, Mail, MapPin, Menu, X, Sparkles,
  GraduationCap, Award, ExternalLink, Phone
} from "lucide-react";

type Project = {
  number: string;
  name: string;
  subtitle: string;
  description: string;
  stack: string[];
  responsibilities: string[];
  url: string;
  accent: string;
};

const skills = [
  { group: "Core", items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "SCSS"] },
  { group: "Angular ecosystem", items: ["Angular 7 & 15", "RxJS", "NgRx", "Angular Signals", "Angular Material"] },
  { group: "UI & visualization", items: ["Bootstrap", "Tailwind CSS", "Chart.js", "Responsive UI", "WCAG accessibility"] },
  { group: "Quality & delivery", items: ["Jasmine", "Karma", "Git", "CI/CD", "REST API integration"] },
];

const projects: Project[] = [
  {
    number: "01",
    name: "MAD Store",
    subtitle: "Mobile app design & learning platform",
    description: "A web-based mobile app development tool that helps students experience and learn the design thinking process through a collection of interactive modules.",
    stack: ["Angular 15", "TypeScript", "HTML", "CSS", "REST APIs"],
    responsibilities: [
      "Architected responsive UI screens as reusable Angular components.",
      "Integrated RESTful APIs for real-time data fetching and user interactivity.",
      "Contributed to system architecture discussions, technical documentation, and sprint planning.",
      "Troubleshot critical application and production issues across the delivery lifecycle.",
      "Worked with Product, UX/UI, Backend, QA, and DevOps teams to deliver features."
    ],
    url: "https://www.mad-store.com",
    accent: "mint",
  },
  {
    number: "02",
    name: "Engagifii MEams",
    subtitle: "Association management & member engagement",
    description: "An all-in-one Association Management System for associations, nonprofits, educational and legal organizations, and government affairs teams.",
    stack: ["Angular 7", "TypeScript", "NgRx", "RxJS", "Chart.js", "Java APIs"],
    responsibilities: [
      "Designed shared, reusable UI components for enterprise application screens.",
      "Built Chart.js visualizations to present user-specific consumption data.",
      "Integrated Java / Spring Boot REST APIs using RxJS.",
      "Implemented NgRx state management, lazy loading, sorting, filtering, and pagination for datasets exceeding 5,000 users.",
      "Participated in code reviews and collaborated with product owners and backend engineers in Agile/Scrum."
    ],
    url: "https://engagifii.engagifii.com/launch",
    accent: "lavender",
  },
];

const experience = [
  "Developed and maintained enterprise Angular applications across CRM, Events, Revenue, and Communication modules.",
  "Built reusable frontend components using Angular, JavaScript, TypeScript, HTML5, and SCSS, integrating RESTful APIs.",
  "Improved application performance and security through NgRx state management, lazy loading, code splitting, and caching strategies.",
  "Applied Angular Material to maintain a consistent and accessible design system.",
  "Partnered with Product Owners, Backend, Data, and QA teams to translate business requirements into technical solutions."
];

function SectionLabel({ children }: { children: string }) {
  return <div className="section-label"><span className="label-dot" />{children}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"],
    ["Experience", "#experience"], ["Education", "#education"], ["Contact", "#contact"]
  ];

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Vikas Kumar home">
          <span className="brand-mark">VK</span>
          <span style={{ fontSize: "26px" }}>Vikas Kumar<span className="brand-period">.</span>
           <i style={{ display: "block", fontSize: "14px", fontWeight: "normal", color: "var(--text-secondary)" }}>Lead Frontend Developer (Angular | React)</i>
          </span>
         
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-cta" href="mailto:vikashmarch1.kumar@gmail.com" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="availability-dot" /> OPEN TO SENIOR FRONTEND OPPORTUNITIES</div>
            <h1>Building thoughtful<br />digital experiences<span className="accent-dot">.</span></h1>
            <p className="hero-intro">I&apos;m <strong>Vikas Kumar</strong>, a Frontend Lead Angular/React Developer with 14 years of experience turning complex business needs into scalable, high-performance web applications.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
              <a className="text-link"  href={`${import.meta.env.BASE_URL}Vikas-Kumar-Resume.docx`} download="Vikas-Kumar-Resume.docx">Download resume <ArrowDown size={15} /></a>
            </div>
            <a className="hero-contact-link" href="mailto:vikashmarch1.kumar@gmail.com">or get in touch <ArrowUpRight size={13} /></a>
            <div className="hero-meta">
              <span><MapPin size={15} /> Noida, India</span>
              <span><BriefcaseBusiness size={15} /> 14 years experience</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative developer profile graphic">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-card">
              <div className="art-card-top"><span /><span /><span /><small>developer.ts</small></div>
              <div className="code-lines">
                <p><i>01</i><b>const</b> developer = {"{"}</p>
                <p><i>02</i>&nbsp;&nbsp;name: <em>&quot;Vikas Kumar&quot;</em>,</p>
                <p><i>03</i>&nbsp;&nbsp;role: <em>&quot;Frontend Engineer&quot;</em>,</p>
                <p><i>04</i>&nbsp;&nbsp;focus: [</p>
                <p><i>05</i>&nbsp;&nbsp;&nbsp;&nbsp;<em>&quot;Angular&quot;</em>, <em>&quot;TypeScript&quot;</em>,</p>
                <p><i>06</i>&nbsp;&nbsp;&nbsp;&nbsp;<em>&quot;Scalable UI&quot;</em></p>
                <p><i>07</i>&nbsp;&nbsp;],</p>
                <p><i>08</i>&nbsp;&nbsp;experience: <strong>11</strong></p>
                <p><i>09</i>{"}"};</p>
              </div>
              <div className="art-card-footer"><span className="terminal-dot" /> Building what&apos;s next</div>
            </div>
            <div className="floating-tag tag-angular"><span>A</span> Angular</div>
            <div className="floating-tag tag-ts"><span>TS</span> TypeScript</div>
            <div className="floating-note"><Sparkles size={15} /> Clean code. Clear thinking.</div>
          </div>
          <a href="#about" className="scroll-cue"><span>SCROLL TO DISCOVER</span><ArrowDown size={15} /></a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <p>14<span>+</span><small>years building for the web</small></p>
            <p>2<span></span><small>featured enterprise projects</small></p>
            <p>UI<span></span><small>architecture & performance</small></p>
            <p>∞<span></span><small>curiosity to keep learning</small></p>
          </div>
        </section>

        <section className="section-wrap content-section about-section" id="about">
          <div className="section-aside"><SectionLabel>01 / ABOUT</SectionLabel></div>
          <div className="section-main about-grid">
            <div>
              <h2>Engineering interfaces<br /><span className="muted-heading">that make an impact.</span></h2>
            </div>
            <div className="about-copy">
              <p className="lead">I&apos;m a frontend engineer who enjoys bringing clarity to complexity.</p>
              <p>Over the last 14 years, I&apos;ve worked on enterprise SaaS products and data-rich applications, building reusable interfaces and reliable frontend foundations. My work spans CRM, events, revenue, and communication modules.</p>
              <p>I care about maintainable architecture, accessible experiences, performance, and close collaboration across product and engineering teams.</p>
              <div className="social-links">
                <a href="https://linkedin.com/in/vikaskumar011" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
                <a href="https://vikaskumarorg.github.io/portfolio/" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section skills-section" id="skills">
          <div className="section-aside"><SectionLabel>02 / TOOLKIT</SectionLabel></div>
          <div className="section-main">
            <div className="section-heading-row">
              <h2>My technical <span className="muted-heading">toolkit.</span></h2>
              <p>A practical set of tools for building robust, user-friendly web products.</p>
            </div>
            <div className="skill-grid">
              {skills.map((group, index) => (
                <article className="skill-card" key={group.group}>
                  <div className="skill-card-top"><span>0{index + 1}</span><Code2 size={19} /></div>
                  <h3>{group.group}</h3>
                  <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-band" id="projects">
          <div className="section-wrap content-section projects-section">
            <div className="section-aside"><SectionLabel>03 / SELECTED WORK</SectionLabel></div>
            <div className="section-main">
              <div className="section-heading-row">
                <h2>Selected <span className="muted-heading">projects.</span></h2>
                <p>Enterprise products where thoughtful UI engineering meets real business needs.</p>
              </div>
              <div className="project-list">
                {projects.map(project => (
                  <article className={`project-card ${project.accent}`} key={project.number}>
                    <div className="project-visual">
                      <div className="project-window">
                        <div className="window-bar"><span /><span /><span /><small>{project.name.toLowerCase().replace(/ /g, "-")}.app</small></div>
                        <div className="mock-dashboard">
                          <div className="mock-sidebar"><b>●</b><i /><i /><i /><i /></div>
                          <div className="mock-content">
                            <div className="mock-title" /><div className="mock-subtitle" />
                            <div className="mock-stats"><span /><span /><span /></div>
                            <div className="mock-chart"><div /><div /><div /><div /><div /><div /><div /></div>
                            <div className="mock-table"><i /><i /><i /></div>
                          </div>
                        </div>
                      </div>
                      <span className="visual-index">{project.number}</span>
                    </div>
                    <div className="project-info">
                      <div className="project-kicker">FEATURED PROJECT&nbsp; / &nbsp;{project.number}</div>
                      <h3>{project.name}</h3>
                      <h4>{project.subtitle}</h4>
                      <p>{project.description}</p>
                      <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                      <div className="responsibility">
                        <strong>MY CONTRIBUTION</strong>
                        <ul>{project.responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
                      </div>
                      <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Visit project <ExternalLink size={15} /></a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section experience-section" id="experience">
          <div className="section-aside"><SectionLabel>04 / EXPERIENCE</SectionLabel></div>
          <div className="section-main">
            <div className="section-heading-row">
              <h2>Where I&apos;ve <span className="muted-heading">grown.</span></h2>
              <p>Building products, strengthening foundations, and growing with great teams.</p>
            </div>
            <article className="timeline-card">
              <div className="timeline-marker"><span /></div>
              <div className="timeline-top">
                <div><span className="company-label">CURRENT ORGANIZATION</span><h3>Crescerance India Pvt. Ltd.</h3><p>Software Engineer III</p></div>
                <span className="date-pill">August 2015 — Present</span>
              </div>
              <p className="timeline-summary">Developing and maintaining scalable enterprise Angular applications across CRM, Events, Revenue, and Communication modules.</p>
              <ul className="experience-list">{experience.map(item => <li key={item}>{item}</li>)}</ul>
              <div className="experience-tags"><span>Angular</span><span>TypeScript</span><span>NgRx</span><span>RxJS</span><span>Angular Material</span><span>Agile / Scrum</span></div>
            </article>
          </div>
        </section>

        <section className="education-band" id="education">
          <div className="section-wrap content-section">
            <div className="section-aside"><SectionLabel>05 / EDUCATION</SectionLabel></div>
            <div className="section-main">
              <h2>Learning is a <span className="muted-heading">constant.</span></h2>
              <div className="education-grid">
                <article className="education-card">
                  <GraduationCap size={21} />
                  <span className="education-year">2014 — 2016</span>
                  <h3>Master of Computer Applications</h3>
                  <p>Sikkim Manipal University</p>
                  <small>Grade: 64%</small>
                </article>
                <article className="education-card">
                  <GraduationCap size={21} />
                  <span className="education-year">2010 — 2014</span>
                  <h3>B.Tech. — Computer Science & Engineering</h3>
                  <p>Sant Longowal Institute of Engineering and Technology</p>
                  <small>Grade: C</small>
                </article>
              </div>
              <div className="extras-grid">
                <div className="extra-item"><Award size={18} /><div><strong>Angular — The Complete Guide</strong><span>Udemy · 2021</span></div></div>
                <div className="extra-item"><Award size={18} /><div><strong>Multimedia and Web Designing</strong><span>Oxford Software Institute · 2011</span></div></div>
                <div className="extra-item award-highlight"><Sparkles size={18} /><div><strong>Annual Star Performer</strong><span>Recognized in 2015 & 2019 for successful, timely project delivery.</span></div></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-orb orb-a" /><div className="contact-orb orb-b" />
          <div className="contact-content">
            <SectionLabel>06 / CONTACT</SectionLabel>
            <h2>Have a challenge<br />worth solving<span className="accent-dot">?</span></h2>
            <p>I&apos;m always interested in discussing meaningful products, frontend architecture, and opportunities to build something impactful.</p>
            <div className="contact-actions">
              <a className="button button-light" href="mailto:vikashmarch1.kumar@gmail.com">Start a conversation <ArrowUpRight size={17} /></a>
              <a className="contact-resume-link" href="/Vikas-Kumar-Resume.docx" download="Vikas-Kumar-Resume.docx">Download resume <ArrowDown size={15} /></a>
            </div>
            <div className="contact-details">
              <a href="mailto:vikashmarch1.kumar@gmail.com"><Mail size={16} /> vikashmarch1.kumar@gmail.com</a>
              <a href="tel:+918285320727"><Phone size={16} /> +91 8285320727</a>
              <span><MapPin size={16} /> Noida, Uttar Pradesh, India</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">VK</span><span>Vikas Kumar<span className="brand-period">.</span></span></a>
        <p>Designed with intention. Built with React & TypeScript.</p>
        <div className="footer-right"><span>© {new Date().getFullYear()} Vikas Kumar</span><a href="#home" aria-label="Back to top"><ArrowUpRight size={17} /></a></div>
      </footer>
    </div>
  );
}

export default App;
