import React, { useMemo, useState } from "react";
import Chatbot from "./Chatbot.jsx";
import "./profile.css";
import { motion } from "framer-motion";
import {
  Activity, ArrowDownRight, ArrowRight, Award, BarChart3, BrainCircuit,
  BriefcaseBusiness, Check, ChevronRight, Code2, Copy, Database, ExternalLink,
  FileText, Github, GraduationCap, Linkedin, Mail, Menu, Moon, Network,
  Send, Sparkles, Terminal, X, Zap
} from "lucide-react";

const projects = [
  {
    id: "cancer", number: "01", category: "Full-stack ML",
    title: "Breast Cancer Prediction System",
    subtitle: "End-to-end diagnostic classification application",
    description: "A machine learning application that predicts whether a tumor is benign or malignant from diagnostic features, served through a FastAPI REST API and a React interface.",
    stack: ["Python", "Scikit-learn", "FastAPI", "React.js", "Joblib", "Vercel"],
    bullets: ["Built and evaluated a classification model on patient diagnostic features.", "Exposed real-time predictions and confidence scores through FastAPI.", "Applied feature scaling and Joblib model persistence for consistent deployment."],
    github: "https://github.com/Tharun-sandesh/Breast_cancer-_prediction",
    live: "https://breast-cancer-prediction-three.vercel.app",
    metric: "Live deployment", metricLabel: "React + FastAPI"
  },
  {
    id: "bank", number: "02", category: "Imbalanced classification",
    title: "Bank Term-Deposit Prediction",
    subtitle: "Leakage-safe classification and business analysis",
    description: "A reproducible machine learning workflow for predicting term-deposit subscriptions, designed around careful preprocessing and metrics suited to imbalanced data.",
    stack: ["Python", "Scikit-learn", "Pandas", "ColumnTransformer", "PR-AUC"],
    bullets: ["Built a Pipeline and ColumnTransformer to prevent data leakage.", "Excluded call duration as a leakage source and engineered a pdays indicator.", "Compared classifiers using PR-AUC and ROC-AUC; selected by PR-AUC and analysed threshold trade-offs."],
    github: "", live: "",
    metric: "100/100", metricLabel: "Project grade"
  },
  {
    id: "traffic", number: "03", category: "Computer vision",
    title: "Traffic Sign Recognition",
    subtitle: "43-class image classification",
    description: "A computer vision pipeline that crops traffic signs, extracts HOG features and classifies signs using LinearSVC.",
    stack: ["Python", "Scikit-learn", "HOG", "LinearSVC", "Joblib"],
    bullets: ["Processed 39,209 training images using ROI bounding boxes and 32×32 grayscale crops.", "Compared regularization values with a stratified validation split and balanced class weights.", "Evaluated on the official 12,630-image test set and analysed class-wise errors."],
    github: "", live: "",
    metric: "94.49%", metricLabel: "Test accuracy"
  },
  {
    id: "forecast", number: "04", category: "Time series",
    title: "Temperature & Rainfall Forecasting",
    subtitle: "Classical forecasting with statistical validation",
    description: "Time-series analysis and forecasting for monthly temperature and rainfall, comparing statistical baselines and seasonal models.",
    stack: ["Python", "Statsmodels", "SARIMA", "Holt-Winters", "Pandas"],
    bullets: ["Analysed approximately 450 monthly temperature observations using decomposition, ADF, ACF and PACF.", "Compared Naive, Seasonal Naive, Linear Trend, Holt-Winters and SARIMA using chronological splits.", "Produced a 12-month temperature forecast with 95% prediction intervals and checked rainfall residuals."],
    github: "", live: "",
    metric: "12 months", metricLabel: "Forecast horizon"
  }
];

const skillGroups = [
  { title: "Programming", icon: Code2, items: ["Python", "JavaScript", "SQL"] },
  { title: "Machine Learning & AI", icon: BrainCircuit, items: ["Supervised Learning", "Classification", "Time Series Forecasting", "Feature Engineering", "Data Preprocessing", "Model Evaluation", "NLP", "RAG", "Data Analysis"] },
  { title: "ML Libraries", icon: Activity, items: ["Scikit-learn", "TensorFlow", "Keras", "Pandas", "NumPy", "Statsmodels", "Joblib"] },
  { title: "Backend & APIs", icon: Terminal, items: ["FastAPI", "REST APIs", "Socket.io"] },
  { title: "Frontend", icon: Code2, items: ["React.js", "Streamlit", "HTML5", "CSS3"] },
  { title: "Data & Tools", icon: Database, items: ["MySQL", "MongoDB", "ChromaDB", "Docker", "Vercel", "Git", "GitHub", "Jupyter", "Excel"] }
];

const experience = [
  { role: "Web Developer Intern", company: "Codec Technologies", place: "Ranchi, India", date: "Mar 2025 — Apr 2025", points: ["Built a MERN weather app using REST APIs and optimized data queries, making visualizations render 25% faster.", "Developed a Productivity Hub with task tracking views, streamlining task reporting by 30%.", "Created a real-time chat tool with Socket.io and a collaborative digital whiteboard.", "Wrote technical documentation and testing guidelines, reducing debugging cycles by 15%."] },
  { role: "Web Developer Intern", company: "Bharat Intern", place: "Hyderabad, India", date: "Aug 2021 — Sep 2021", points: ["Built responsive web applications and a ReactJS dashboard clone integrated with mock REST APIs."] }
];

const nav = [
  ["Home", "home"], ["About", "about"], ["Skills", "skills"], ["Projects", "projects"],
  ["Experience", "experience"], ["Education", "education"], ["Contact", "contact"]
];

function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function App() {
  const [active, setActive] = useState("home");
  const [filter, setFilter] = useState("All");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selected, setSelected] = useState(null);
  const filters = ["All", "Full-stack ML", "Imbalanced classification", "Computer vision", "Time series"];
  const visibleProjects = useMemo(() => filter === "All" ? projects : projects.filter(p => p.category === filter), [filter]);

  const goTo = (id) => {
    setActive(id);
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("tharunsandesh22@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { window.location.href = "mailto:tharunsandesh22@gmail.com"; }
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="brand"><div className="brand-mark"><img src="/profile.png" alt="Tharun Kumar"/></div><div><strong>THARUN KUMAR</strong><small>AI / ML ENGINEER</small></div></div>
        <div className="side-label">WORKSPACE</div>
        <nav className="side-nav">
          {nav.map(([label, id], i) => <button key={id} className={active === id ? "nav-link active" : "nav-link"} onClick={() => goTo(id)}><span className="nav-index">0{i+1}</span><span>{label}</span>{active === id && <ChevronRight size={15}/>}</button>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="availability"><span className="pulse"></span><div><b>Open to opportunities</b><small>AI / ML · Python · Software</small></div></div>
          <div className="side-social"><a href="https://github.com/Tharun-sandesh" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="https://www.linkedin.com/in/tharun-kumar-a90900275?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="mailto:tharunsandesh22@gmail.com" aria-label="Email"><Mail size={17}/></a></div>
          <small className="copyright">© 2026 Tharun Kumar</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>PORTFOLIO</span><ChevronRight size={13}/><b>{active.toUpperCase()}</b></div>
          <div className="top-actions"><span className="top-status"><i></i> Available for opportunities</span><a className="resume-button" href="/resume.pdf" target="_blank" rel="noreferrer"><FileText size={15}/> Resume <ExternalLink size={13}/></a><button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button></div>
        </header>

        <section className="hero section-pad" id="home">
          <div className="hero-copy">
            <motion.div className="hero-kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><span className="kicker-dot"></span> HELLO, I'M THARUN <span className="kicker-line"></span></motion.div>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }}>Building intelligent<br/><em>solutions</em> with data<span className="blue-dot">.</span></motion.h1>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .18 }}>AI/ML Engineer focused on turning data into practical products — from leakage-safe machine learning pipelines to APIs and interactive applications.</motion.p>
            <motion.div className="hero-cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .26 }}><button className="primary-btn" onClick={() => goTo("projects")}>Explore my work <ArrowDownRight size={17}/></button><button className="text-btn" onClick={() => goTo("contact")}>Let's connect <ArrowRight size={16}/></button></motion.div>
            <div className="hero-meta"><span><MapPinIcon/> Hyderabad, India</span><span className="meta-divider"></span><span><span className="pulse"></span> Open to opportunities</span></div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .15, duration: .6 }}>
            <div className="visual-glow"></div><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="profile-core"><div className="core-grid"></div><div className="core-initials"><img src="/profile.png" alt="Tharun Kumar"/></div><div className="core-caption">AI / ML ENGINEER</div></div>
            <div className="float-chip chip-python"><Code2 size={15}/> Python</div><div className="float-chip chip-brain"><BrainCircuit size={16}/> Machine Learning</div><div className="float-chip chip-api"><Network size={15}/> FastAPI</div><div className="float-chip chip-data"><Database size={15}/> Data Science</div>
            <div className="visual-corner">FIG. 01 <span>— PROFILE</span></div>
          </motion.div>
          <div className="hero-bottomline"><span>SCROLL TO EXPLORE</span><div></div><span>01 / 07</span></div>
        </section>

        <section className="stats-strip">
          <div><strong>04</strong><span>Evaluated projects</span></div><div><strong>94.49<span>%</span></strong><span>Traffic sign accuracy</span></div><div><strong>100<span>/100</span></strong><span>Project grade</span></div><div><strong>02</strong><span>Internship experiences</span></div>
        </section>

        <section className="section-pad content-section" id="about">
          <SectionTitle eyebrow="01 — ABOUT ME" title="Curious by nature. Builder by practice." text="I enjoy solving real problems with a mix of analytical thinking, machine learning and product-focused engineering."/>
          <div className="about-grid"><div className="about-main"><p className="large-copy">I'm a Computer Science graduate from <b>IIIT Ranchi</b>, interested in building end-to-end AI/ML solutions that are not only accurate, but also reliable and useful.</p><p>My approach is practical: understand the data, build a sound preprocessing workflow, compare models with metrics that fit the problem, and make the result accessible through an API or interface.</p><p>Across classification, computer vision and time-series forecasting, I've worked through the complete project lifecycle — from exploratory analysis to evaluation and deployment.</p><button className="inline-link" onClick={() => goTo("contact")}>Get in touch <ArrowRight size={15}/></button></div>
            <div className="about-aside"><div className="aside-card"><span className="aside-icon"><GraduationCap size={19}/></span><small>EDUCATION</small><b>B.Tech — Computer Science</b><span>IIIT Ranchi · 2021–2025</span></div><div className="aside-card"><span className="aside-icon"><Sparkles size={19}/></span><small>FOCUS AREAS</small><b>Machine Learning · NLP · RAG</b><span>Modeling, evaluation & deployment</span></div><div className="aside-card"><span className="aside-icon"><Zap size={19}/></span><small>WORKING STYLE</small><b>End-to-end problem solving</b><span>Data → Model → API → Interface</span></div></div>
          </div>
        </section>

        <section className="section-pad content-section alt-section" id="skills">
          <SectionTitle eyebrow="02 — TOOLKIT" title="Technical skills" text="A practical toolkit for developing, evaluating and shipping data-driven applications."/>
          <div className="skills-grid">{skillGroups.map((g, i) => {const Icon = g.icon; return <motion.div className="skill-card" key={g.title} whileHover={{ y: -4 }} transition={{ duration: .2 }}><div className="skill-card-top"><span className="skill-icon"><Icon size={18}/></span><span className="skill-count">0{i+1}</span></div><h3>{g.title}</h3><div className="skill-tags">{g.items.map(s => <span key={s}>{s}</span>)}</div></motion.div>})}</div>
        </section>

        <section className="section-pad content-section" id="projects">
          <SectionTitle eyebrow="03 — SELECTED WORK" title="Projects that move beyond theory." text="A selection of evaluated projects demonstrating modeling, engineering and analytical problem-solving."/>
          <div className="project-toolbar"><span className="project-total">SHOWING <b>{visibleProjects.length.toString().padStart(2,"0")}</b> PROJECTS</span><div className="filter-list">{filters.map(f => <button key={f} onClick={() => setFilter(f)} className={filter === f ? "filter active" : "filter"}>{f}</button>)}</div></div>
          <div className="projects-grid">{visibleProjects.map(p => <motion.article layout className="project-card" key={p.id} whileHover={{ y: -5 }}><div className="project-top"><span className="project-number">{p.number} / PROJECT</span><span className="project-category">{p.category}</span></div><div className="project-art"><div className={`art-orb art-${p.id}`}></div><div className="art-lines"></div><div className="art-symbol">{p.id === "cancer" ? <Activity/> : p.id === "bank" ? <BarChart3/> : p.id === "traffic" ? <BrainCircuit/> : <Zap/>}</div><span className="art-label">CASE STUDY</span></div><div className="project-body"><h3>{p.title}</h3><p className="project-subtitle">{p.subtitle}</p><p className="project-description">{p.description}</p><div className="project-metric"><strong>{p.metric}</strong><span>{p.metricLabel}</span></div><div className="project-tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div><button className="project-open" onClick={() => setSelected(p)}>View project details <ArrowUpRightIcon/></button></div></motion.article>)}</div>
        </section>

        <section className="section-pad content-section alt-section" id="experience">
          <SectionTitle eyebrow="04 — EXPERIENCE" title="Learning by building with teams." text="Web development internships that strengthened my ability to build, integrate and test real applications."/>
          <div className="timeline">{experience.map((e, i) => <div className="timeline-item" key={e.company}><div className="timeline-marker">{i+1}</div><div className="timeline-content"><div className="timeline-head"><div><h3>{e.role}</h3><b>{e.company}</b><span className="timeline-place"> · {e.place}</span></div><span className="timeline-date">{e.date}</span></div><ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul></div></div>)}</div>
        </section>

        <section className="section-pad content-section" id="education">
          <SectionTitle eyebrow="05 — EDUCATION & RECOGNITION" title="The foundation behind the work."/>
          <div className="credentials-grid"><div className="credential-card education-card"><span className="credential-icon"><GraduationCap/></span><small>2021 — 2025</small><h3>B.Tech, Computer Science & Engineering</h3><p>Indian Institute of Information Technology, Ranchi</p><div className="cgpa"><strong>7.82</strong><span>/ 10 CGPA</span></div></div><div className="credential-card"><span className="credential-icon"><Award/></span><small>CERTIFICATIONS</small><h3>AI & Data Science</h3><ul><li>AI Engineer (AIEngg) Training — DataMites, 2026</li><li>Artificial Intelligence Expert — IABAC, 2026</li><li>Data Science Foundation — IABAC, 2026</li></ul></div><div className="credential-card"><span className="credential-icon"><Award/></span><small>ACHIEVEMENTS & LEADERSHIP</small><h3>Leadership beyond the classroom</h3><ul><li>Gold Medalist and Captain, IIIT Ranchi Sports (2023) — Chess and Volleyball.</li><li>Silver Medalist, National Sports Day (2023).</li><li>Core Team Executive, Communion Vibrant 9.0 — organized 35+ mock interviews and built tracking for 400+ students.</li></ul></div></div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-glow"></div><SectionTitle eyebrow="06 — CONTACT" title="Have a problem worth solving?" text="I'm interested in opportunities where I can contribute to machine learning, AI engineering and software development."/>
          <div className="contact-panel"><div><span className="contact-label">LET'S START A CONVERSATION</span><h3>Let's build something<br/><em>meaningful.</em></h3><p>Reach out for opportunities, collaborations or a conversation about AI and technology.</p></div><div className="contact-actions"><button className="contact-email" onClick={copyEmail}><Mail size={18}/><span>tharunsandesh22@gmail.com</span>{copied ? <Check size={17}/> : <Copy size={16}/>}</button><a href="mailto:tharunsandesh22@gmail.com" className="primary-btn">Send an email <Send size={16}/></a><div className="contact-social"><a href="https://github.com/Tharun-sandesh" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ExternalLink size={12}/></a><a href="https://www.linkedin.com/in/tharun-kumar-a90900275?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={12}/></a></div></div></div>
          <footer><span>© 2026 THARUN KUMAR</span><span>DESIGNED & BUILT WITH PURPOSE <span className="blue-dot">✦</span></span><button onClick={() => goTo("home")}>BACK TO TOP ↑</button></footer>
        </section>
      </main>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><motion.div className="project-modal" initial={{ opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close"><X/></button><span className="eyebrow">{selected.number} — {selected.category}</span><h2>{selected.title}</h2><p className="modal-intro">{selected.description}</p><h4>WHAT I WORKED ON</h4><ul>{selected.bullets.map(b => <li key={b}>{b}</li>)}</ul><h4>TECH STACK</h4><div className="project-tags">{selected.stack.map(s => <span key={s}>{s}</span>)}</div><div className="modal-links">{selected.github && <a href={selected.github} target="_blank" rel="noreferrer"><Github size={16}/> View GitHub <ExternalLink size={13}/></a>}{selected.live && <a href={selected.live} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Live application <ArrowRight size={13}/></a>}</div></motion.div></div>}
      <Chatbot />
    </div>
  );
}

function MapPinIcon(){return <span className="pin-icon">⌖</span>}
function ArrowUpRightIcon(){return <ArrowDownRight size={16}/>}

export default App;
