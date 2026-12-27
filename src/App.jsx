import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download,
  Code2, BrainCircuit, Database, Layers3, GraduationCap, BriefcaseBusiness,
  ExternalLink, Sparkles, MapPin, ChevronRight
} from "lucide-react";

const PROFILE = {
  name: "Shaik Safiya Sulthana",
  role: "AI & Data Science Student",
  email: "sksafiyasulthana17@gmail.com", // Replace with your email
  linkedin: "https://www.linkedin.com/in/shaik-safiya-sulthana-24228a2ba/", // Replace with your LinkedIn URL
  github: "https://github.com/safiyasulthana17", // Replace with your GitHub URL
  resume: "https://drive.google.com/file/d/1MknaZZvq1YSP8l_pv22p0ntcVlwGdpVR/view?usp=sharing", // Add your resume PDF to the public folder
};

const projects = [
  {
    number: "01",
    name: "SmartBuildX",
    type: "AI / Machine Learning · Full Stack",
    description: "An intelligent construction planning platform that estimates project costs, predicts risks and supports project optimization through multi-task machine learning.",
    stack: ["Python", "FastAPI", "React", "XGBoost", " scikit-learn"],
    highlight: "Multi-task prediction",
    link: "https://smartbuildx.vercel.app/",
    github: "https://github.com/safiyasulthana17/smartBuild",
    tone: "lavender",
  },
  {
    number: "02",
    name: "SmartVote Hub",
    type: "Full Stack Development",
    description: "A digital voting application built to support a structured voting workflow with a Java and MySQL backend.",
    stack: ["Java", "Spring Boot", "Spring Security", "MySQL", "Bootstrap"],
    highlight: "Secure voting workflow",
    link: "#",
    github: "https://github.com/safiyasulthana17/online-voting-system",
    tone: "mint",
  },
  {
    number: "03",
    name: "Verdant",
    type: "Web Development · Recommendation System",
    description: "A crop recommendation project designed to help users explore suitable crop choices through a web-based experience.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    highlight: "Agriculture technology",
    link: "#",
    github: "https://github.com/safiyasulthana17/verdant",
    tone: "peach",
  },
];

const skillGroups = [
  { icon: Code2, title: "Programming", skills: ["Java", "Python", "C"] },
  { icon: BrainCircuit, title: "AI & Data", skills: ["Machine Learning", "Data Analytics", "Pandas", "NumPy"] },
  { icon: Database, title: "Database & Backend", skills: ["SQL", "MySQL", "DBMS", "Spring Boot", "FastAPI"] },
  { icon: Layers3, title: "Web & Tools", skills: ["React", "Next.js", "HTML", "CSS", "Git", "GitHub"] },
];

const experience = [
  { title: "Pega — National Internship", period: "Aug - Sep 2026", detail: "Completed a one-month national internship and gained exposure to the Pega platform." },
  { title: "SmartBridge — ServiceNow Virtual Internship", period: "Completed", detail: "Completed a virtual internship focused on the ServiceNow platform." },
  { title: "CSC — AI/ML Internship", period: "May - Jun 2026", detail: "Worked with Python-based data preparation and machine learning concepts." },
  { title: "APSSDC — Data Analysis Using Python", period: "May – July 2025", detail: "Completed a remote internship focused on data analysis using Python." },
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div className="section-heading" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = ["About", "Projects", "Skills", "Experience", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>Safiya Sulthana Shaik<span>.</span></a>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href={PROFILE.resume} download>Resume <Download size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <span className="status-dot" /> OPEN TO INTERNSHIPS & FRESHER OPPORTUNITIES
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.65 }}>
              Turning ideas into <span className="gradient-text">intelligent</span> experiences.
            </motion.h1>
            <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
              I'm <strong>{PROFILE.name}</strong>, an AI & Data Science undergraduate who enjoys building practical software and exploring how AI can solve real-world problems.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.48 }}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Let's connect <ChevronRight size={17} /></a>
            </motion.div>
            <motion.div className="social-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href={`mailto:${PROFILE.email}`} aria-label="Email"><Mail size={18} /></a>
              <span className="social-caption">Based in Andhra Pradesh, India</span>
            </motion.div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.7 }}>
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-card">
              <div className="art-card-top"><span /><span /><span /><small>building_with_purpose.py</small></div>
              <div className="code-lines">
                <p><i>01</i><span className="code-purple">class</span> <b>Safiya</b>:</p>
                <p><i>02</i>&nbsp;&nbsp;focus = <em>"AI + Software"</em></p>
                <p><i>03</i>&nbsp;&nbsp;curiosity = <em>"Always learning"</em></p>
                <p><i>04</i>&nbsp;&nbsp;build( <strong>ideas</strong> )</p>
                <p><i>05</i><span className="code-green">return</span> impact</p>
              </div>
              <div className="art-card-footer"><Sparkles size={14} /> Curious mind. Practical builder.</div>
            </div>
            <div className="floating-chip chip-ai"><BrainCircuit size={17} /> AI & ML</div>
            <div className="floating-chip chip-code"><Code2 size={17} /> Java · Python</div>
            <div className="art-caption">A little bit of logic, a lot of curiosity.</div>
          </motion.div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap section-block" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curious by nature. Driven to build." description="I like learning how things work, turning concepts into projects and continuously improving the way I solve problems." />
          <div className="about-grid">
            <motion.div className="about-note" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="note-mark">“</div>
              <p>My goal is to grow as an engineer who can connect strong fundamentals with thoughtful, useful technology.</p>
              <span>— Safiya Sulthana Shaik</span>
            </motion.div>
            <motion.div className="about-details" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p>I'm pursuing a <strong>B.Tech in Artificial Intelligence & Data Science</strong> at Lakireddy Bali Reddy College of Engineering. My interests span software development, machine learning and data-driven applications.</p>
              <p>Through internships and projects, I've explored Python-based data work, Java application development and full-stack technologies. I enjoy collaborating, learning new tools and making ideas work beyond the classroom.</p>
              <div className="mini-facts">
                <div><GraduationCap size={18} /><span><b>B.Tech AI & DS</b><small>Expected 2027</small></span></div>
                <div><MapPin size={18} /><span><b>Andhra Pradesh</b><small>India</small></span></div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title="Projects that make ideas real." description="A few things I've worked on, combining software development with practical problem-solving." />
          <div className="project-grid">
            {projects.map((project) => (
              <motion.article className={`project-card ${project.tone}`} key={project.number} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
                <div className="project-top"><span className="project-number">{project.number} / 03</span><span className="project-highlight">{project.highlight}</span></div>
                <div className="project-visual">
                  {project.number === "01" ? <div className="visual-blueprint"><div className="blueprint-house"><span /><span /><span /></div><div className="blueprint-lines"><i /><i /><i /><i /></div><b>SMARTBUILDX</b></div> :
                   project.number === "02" ? <div className="visual-vote"><div className="vote-circle"><span>✓</span></div><b>YOUR VOICE<br />YOUR VOTE</b><small>SMARTVOTE HUB</small></div> :
                   <div className="visual-leaf"><div className="leaf-shape">✳</div><b>GROW WITH<br />BETTER DATA</b><small>VERDANT</small></div>}
                </div>
                <div className="project-content">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-row">{project.stack.map((tag) => <span key={tag}>{tag.trim()}</span>)}</div>
                  <div className="project-links">
                    <a href={project.link} target="_blank" rel="noreferrer">View project <ArrowUpRight size={15} /></a>
                    <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub`}><Github size={18} /></a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="skills section-wrap section-block" id="skills">
          <SectionHeading eyebrow="MY TOOLKIT" title="Skills I'm growing with." description="A mix of programming fundamentals, development tools and AI-focused technologies." />
          <div className="skill-grid">
            {skillGroups.map(({ icon: Icon, title, skills }) => (
              <motion.div className="skill-card" key={title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="skill-icon"><Icon size={21} /></div><h3>{title}</h3>
                <div className="skill-tags">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </motion.div>
            ))}
          </div>
          <div className="fundamentals"><span>CORE CONCEPTS</span><p>Object-Oriented Programming <i /> Data Structures <i /> DBMS <i /> Problem Solving <i /> REST APIs</p></div>
        </section>

        <section className="experience section-wrap section-block" id="experience">
          <SectionHeading eyebrow="LEARNING IN ACTION" title="Experience & internships." description="Learning through hands-on training, guided projects and exposure to industry tools." />
          <div className="timeline">
            {experience.map((item, index) => (
              <motion.div className="timeline-item" key={item.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
                <div className="timeline-body"><div className="timeline-meta"><span>{item.period}</span><BriefcaseBusiness size={16} /></div><h3>{item.title}</h3><p>{item.detail}</p></div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="education section-wrap section-block">
          <div className="education-card">
            <div className="education-icon"><GraduationCap size={25} /></div>
            <div><span className="eyebrow">EDUCATION</span><h2>Lakireddy Bali Reddy College of Engineering</h2><p>B.Tech · Artificial Intelligence & Data Science</p><span className="education-meta">Expected graduation: 2027 <i /> CGPA: 8.44</span></div>
            <span className="education-badge">Undergraduate</span>
          </div>
        </section>

        <section className="contact section-wrap section-block" id="contact">
          <div className="contact-panel">
            <div className="contact-spark"><Sparkles size={20} /></div>
            <span className="eyebrow">HAVE A ROLE OR IDEA IN MIND?</span>
            <h2>Let's build something<br /><span className="gradient-text">meaningful together.</span></h2>
            <p>I'm open to connecting about internships, fresher opportunities, projects and learning experiences.</p>
            <a className="button button-primary" href={`mailto:${PROFILE.email}`}>Say hello <Mail size={17} /></a>
            <div className="contact-links">
              <a href={`mailto:${PROFILE.email}`}><Mail size={17} /> {PROFILE.email}</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ExternalLink size={13} /></a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ExternalLink size={13} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">Safiya Sulthana Shaik<span>.</span></a>
        <p>Designed & built with curiosity by {PROFILE.name}.</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
