import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  Twitter, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink, 
  Copy, 
  Check, 
  Filter,
  Bot,
  Terminal,
  FileText,
  Volume2,
  VolumeX,
  Sparkles,
  Layers,
  Cpu,
  ShieldCheck,
  Send,
  Zap,
  Phone,
  PhoneCall,
  Activity,
  Cloud,
  Boxes,
  Server,
  Wrench,
  Search,
  Radio
} from 'lucide-react';
import { DATA, Project } from './data';
import { AICopilotModal } from './components/AICopilotModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { ContactModal } from './components/ContactModal';
import { ResumePreviewModal } from './components/ResumePreviewModal';
import { LiveGitHubTracker } from './components/LiveGitHubTracker';
import { ResumeIntelligenceModal } from './components/ResumeIntelligenceModal';
import { sound } from './components/SoundEffects';

const getCategoryIcon = (category: string) => {
  const cat = category.toLowerCase();
  if (cat.includes("cloud") || cat.includes("infra")) return <Cloud size={15} className="hallmark-ico" />;
  if (cat.includes("container") || cat.includes("orchestr")) return <Boxes size={15} className="hallmark-ico" />;
  if (cat.includes("ci/cd") || cat.includes("secops") || cat.includes("security")) return <ShieldCheck size={15} className="hallmark-ico" />;
  if (cat.includes("ai") || cat.includes("full-stack") || cat.includes("development")) return <Sparkles size={15} className="hallmark-ico" />;
  if (cat.includes("observ") || cat.includes("tool")) return <Activity size={15} className="hallmark-ico" />;
  return <Cpu size={15} className="hallmark-ico" />;
};

const getTechIcon = (tech: string) => {
  const t = tech.toLowerCase();
  if (t.includes("aws") || t.includes("s3") || t.includes("cloudfront") || t.includes("eks") || t.includes("ec2") || t.includes("iam") || t.includes("vpc") || t.includes("amplify")) return "devicon-amazonwebservices-plain text-[#FF9900]";
  if (t.includes("linux") || t.includes("ubuntu")) return "devicon-linux-plain text-white";
  if (t.includes("bash") || t.includes("shell")) return "devicon-bash-plain text-[#4EAA25]";
  if (t.includes("terraform")) return "devicon-terraform-plain text-[#844FBA]";
  if (t.includes("docker")) return "devicon-docker-plain text-[#2496ED]";
  if (t.includes("kubernetes") || t.includes("k3s") || t.includes("helm")) return "devicon-kubernetes-plain text-[#326CE5]";
  if (t.includes("argocd") || t.includes("argo cd")) return "devicon-argocd-plain text-[#EF6C00]";
  if (t.includes("jenkins")) return "devicon-jenkins-plain text-[#D33833]";
  if (t.includes("github") || t.includes("git")) return "devicon-github-original text-white";
  if (t.includes("sonarqube")) return "devicon-sonarqube-plain text-[#4E9BCD]";
  if (t.includes("prometheus")) return "devicon-prometheus-original text-[#E6522C]";
  if (t.includes("grafana")) return "devicon-grafana-original text-[#F46800]";
  if (t.includes("python")) return "devicon-python-plain text-[#3776AB]";
  if (t.includes("java") && !t.includes("javascript")) return "devicon-java-plain text-[#ED8B00]";
  if (t.includes("javascript")) return "devicon-javascript-plain text-[#F7DF1E]";
  if (t.includes("typescript")) return "devicon-typescript-plain text-[#3178C6]";
  if (t.includes("react")) return "devicon-react-original text-[#61DAFB]";
  if (t.includes("node")) return "devicon-nodejs-plain text-[#339933]";
  if (t.includes("fastapi")) return "devicon-fastapi-plain text-[#009688]";
  if (t.includes("go") && !t.includes("gitleaks") && !t.includes("mongo")) return "devicon-go-original-wordmark text-[#00ADD8]";
  if (t.includes("mongo")) return "devicon-mongodb-plain text-[#47A248]";
  if (t.includes("mysql")) return "devicon-mysql-plain text-[#4479A1]";
  if (t.includes("nginx")) return "devicon-nginx-original text-[#009639]";
  if (t.includes("vercel")) return "devicon-vercel-original text-white";
  if (t.includes("vite")) return "devicon-vitejs-plain text-[#646CFF]";
  return null;
};

export default function App() {
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const [expandedExperience, setExpandedExperience] = useState<number | null>(null);
  const [expandedProjectHighlights, setExpandedProjectHighlights] = useState<Record<string, boolean>>({});
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeTechCategory, setActiveTechCategory] = useState<number | "all">("all");
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);
  const [isSoundMuted, setIsSoundMuted] = useState<boolean>(false);

  const [isAICopilotOpen, setIsAICopilotOpen] = useState<boolean>(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [isResumeIntelligenceOpen, setIsResumeIntelligenceOpen] = useState<boolean>(false);
  const [intelligenceInitialTab, setIntelligenceInitialTab] = useState<'crawler' | 'analysis' | 'job-match' | 'recruiter'>('crawler');
  const [intelligenceInitialQuery, setIntelligenceInitialQuery] = useState<string>('');
  const [highlightedSection, setHighlightedSection] = useState<string | null>(null);
  const [selectedProjectForDetail, setSelectedProjectForDetail] = useState<Project | null>(null);

  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const handleOpenResumeIntelligence = (tab: 'crawler' | 'analysis' | 'job-match' | 'recruiter' = 'crawler', query: string = '') => {
    setIntelligenceInitialTab(tab);
    setIntelligenceInitialQuery(query);
    sound.playOpenModal();
    setIsResumeIntelligenceOpen(true);
  };

  const handleNavigateToSectionWithHighlight = (sectionId: string, title?: string) => {
    const cleanId = sectionId.startsWith('#') ? sectionId.slice(1) : sectionId;
    const targetElement = document.getElementById(cleanId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setHighlightedSection(cleanId);
      sound.playSuccess();
      setTimeout(() => {
        setHighlightedSection(null);
      }, 3400);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        sound.playOpenModal();
        setIsCommandPaletteOpen(prev => !prev);
      }
      if ((e.metaKey || e.ctrlKey) && (e.key === '/' || e.key === 'j')) {
        e.preventDefault();
        handleOpenResumeIntelligence('crawler');
      }
      if (e.key === 'Escape') {
        setIsAICopilotOpen(false);
        setIsCommandPaletteOpen(false);
        setIsContactOpen(false);
        setIsResumeOpen(false);
        setIsResumeIntelligenceOpen(false);
        setSelectedProjectForDetail(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(DATA.email);
    sound.playSuccess();
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(DATA.phoneRaw);
    sound.playSuccess();
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const toggleSound = () => {
    sound.enabled = !sound.enabled;
    setIsSoundMuted(!sound.enabled);
    if (sound.enabled) sound.playClick();
  };

  const projectCategories = ["All", "Full-Stack & AI", "DevSecOps & Cloud", "Microservices & K8s", "Open Source & CNCF"];

  const filteredProjects = DATA.projects.filter(project => {
    if (selectedCategory === "All") return true;
    return project.category === selectedCategory;
  });

  const handleOpenProjectModal = (projectId: string) => {
    const proj = DATA.projects.find(p => p.id === projectId);
    if (proj) {
      setSelectedProjectForDetail(proj);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="hallmark-page">
      <motion.div
        className="hallmark-scroll-progress"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {copiedEmail && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="hallmark-toast"
          >
            <Check size={16} />
            <span>Email copied to clipboard ({DATA.email})</span>
          </motion.div>
        )}
        {copiedPhone && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="hallmark-toast hallmark-toast--ok"
          >
            <Check size={16} />
            <span>Phone copied ({DATA.phone})</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action HUD (Bottom-Right & Bottom-Left) */}
      <div className="hallmark-fabstack">
        <motion.button 
          id="floating-resume-crawler"
          data-important="true"
          data-important-title="Resume Intelligence Crawler"
          onClick={() => handleOpenResumeIntelligence('crawler')}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="hallmark-fab hallmark-control"
        >
          <Search size={15} />
          <span>Resume Intelligence</span>
        </motion.button>

        <motion.button 
          id="floating-ai-copilot"
          data-important="true"
          data-important-title="AI Resume Copilot"
          onClick={() => {
            sound.playOpenModal();
            setIsAICopilotOpen(true);
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="hallmark-fab hallmark-fab--accent hallmark-control"
        >
          <Bot size={16} />
          <span>AI Resume Copilot</span>
        </motion.button>
      </div>

      <div className="hallmark-fabstack-left">
        <button
          onClick={() => {
            sound.playClick();
            setIsCommandPaletteOpen(true);
          }}
          className="hallmark-fab hallmark-fab--ghost hallmark-control"
        >
          <Terminal size={14} />
          <span>Cmd + K</span>
        </button>

        <a 
          href={`tel:${DATA.phoneRaw}`}
          onClick={handleCopyPhone}
          className="hallmark-fab hallmark-fab--ghost hallmark-control"
          title={`Call or Copy Phone: ${DATA.phone}`}
        >
          <Phone size={14} />
          <span>{DATA.phone}</span>
        </a>

        <button
          onClick={toggleSound}
          title={isSoundMuted ? "Unmute sound effects" : "Mute sound effects"}
          className="hallmark-fab hallmark-fab--ghost hallmark-control"
        >
          {isSoundMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
      </div>

      {/* Header Navigation */}
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="hallmark-nav"
      >
        <a href="#landing" className="hallmark-nav__brand">
          {DATA.name}
        </a>

        <div className="hallmark-nav__links">
          <a href="#about" className="hallmark-nav__link">About</a>
          <a href="#github-live" className="hallmark-nav__link">GitHub Live</a>
          <a href="#services" className="hallmark-nav__link">Capabilities</a>
          <a href="#experience" className="hallmark-nav__link">Experience</a>
          <a href="#work" className="hallmark-nav__link">Projects</a>
          <a href="#skills" className="hallmark-nav__link">Tech Stack</a>
          <a href="#contact" className="hallmark-nav__link">Contact</a>
        </div>

        <div className="hallmark-nav__actions">
          <button 
            id="nav-search-crawler"
            data-important="true"
            data-important-title="Resume Intelligence Crawler"
            onClick={() => handleOpenResumeIntelligence('crawler')}
            className="hallmark-fab hallmark-fab--ghost hallmark-fab--sm hallmark-control"
          >
            <Search size={13} />
            <span>Resume Intelligence</span>
            <kbd className="hallmark-kbd">⌘/</kbd>
          </button>

          <button 
            id="nav-resume"
            data-important="true"
            data-important-title="ATS Resume PDF"
            onClick={() => {
              sound.playClick();
              setIsResumeOpen(true);
            }}
            className="hallmark-fab hallmark-fab--ghost hallmark-fab--sm hallmark-control"
          >
            <FileText size={13} />
            <span>Resume</span>
          </button>

          <button 
            id="nav-connect"
            data-important="true"
            data-important-title="Connect / Hire"
            onClick={() => {
              sound.playClick();
              setIsContactOpen(true);
            }}
            className="hallmark-btn hallmark-btn--sm"
          >
            <Send size={12} />
            <span>Connect</span>
          </button>
        </div>
      </motion.nav>

      <motion.main 
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        className="hallmark-main"
      >
        
        {/* Landing Hero Section */}
        <section id="landing" className="hallmark-hero">
          <div className="hallmark-hero__grid">
            <div className="hallmark-hero__copy">
              <motion.h1 
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="hallmark-hero__title"
              >
                Copilots that <span className="hallmark-sig">ship</span>.
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="hallmark-hero__lede"
              >
                AI full-stack engineering and zero-trust DevSecOps, from model to deploy.
              </motion.p>

              <motion.div 
                initial="hidden"
                animate="visible"
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
                className="hallmark-hero__actions"
              >
                <motion.button
                  id="hero-resume-intelligence"
                  data-important="true"
                  data-important-title="Resume Intelligence Crawler"
                  onClick={() => {
                    sound.playOpenModal();
                    setIsResumeIntelligenceOpen(true);
                  }}
                  variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}
                  className="hallmark-btn"
                >
                  <Search size={16} />
                  <span>Resume Intelligence</span>
                </motion.button>

                <motion.button
                  id="hero-ai-copilot"
                  data-important="true"
                  data-important-title="Interview AI Copilot"
                  onClick={() => {
                    sound.playOpenModal();
                    setIsAICopilotOpen(true);
                  }}
                  variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] } } }}
                  className="hallmark-btn hallmark-btn--line"
                >
                  <Bot size={16} />
                  <span>AI Copilot</span>
                </motion.button>

                <motion.a
                  id="hero-phone"
                  data-important="true"
                  data-important-title="Direct Phone Line"
                  href={`tel:${DATA.phoneRaw}`}
                  onClick={() => sound.playPop()}
                  variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] } } }}
                  className="hallmark-btn hallmark-btn--ghost"
                >
                  <Phone size={15} />
                  <span>{DATA.phone}</span>
                </motion.a>

                <motion.button
                  id="hero-resume"
                  data-important="true"
                  data-important-title="Resume PDF"
                  onClick={() => {
                    sound.playClick();
                    setIsResumeOpen(true);
                  }}
                  variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] } } }}
                  className="hallmark-btn hallmark-btn--ghost"
                >
                  <FileText size={15} />
                  <span>Resume PDF</span>
                </motion.button>
              </motion.div>
            </div>

            <div className="hallmark-hero__visual">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="hallmark-frame"
              >
                <div className="hallmark-frame__title">Deployment ledger · 3-Tier-DevSecOps-Mega-Project</div>
                <div className="hallmark-frame__figure num">90<span className="hallmark-frame__figure-mark">%</span></div>
                <div className="hallmark-frame__cap">Deployment speedup from release friction measured in hours to under four minutes.</div>
                <div className="hallmark-frame__meta">
                  <div>
                    <span>Cluster topology</span>
                    <span className="num">AWS EKS · Multi-AZ</span>
                  </div>
                  <div>
                    <span>Microservices managed</span>
                    <span className="num">11+</span>
                  </div>
                  <div>
                    <span>Security gates</span>
                    <span className="num">Trivy · SonarQube</span>
                  </div>
                  <div>
                    <span>GitOps automation</span>
                    <span className="num">Argo CD</span>
                  </div>
                  <div>
                    <span>Release cycle</span>
                    <span className="num">&lt;4 min</span>
                  </div>
                  <div>
                    <span>Telemetry pipeline</span>
                    <span className="num">Prometheus · Grafana</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Live GitHub Telemetry Section */}
        <section id="github-live" className="hallmark-section" data-important="true" data-important-title="Live GitHub Telemetry">
          <div className="hallmark-section__inner">
            <LiveGitHubTracker />
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="hallmark-section">
          <div className="hallmark-section__inner">
            <div className="hallmark-section__head">
              <h2 className="hallmark-section__title">Engineering trajectory</h2>
            </div>
            <div className="hallmark-about__grid">
              <p className="hallmark-about__body">{DATA.about}</p>
              <div className="hallmark-stats">
                {DATA.stats.map((stat, i) => (
                  <div key={i} className="hallmark-stat">
                    <div className="hallmark-stat__value num">{stat.value}</div>
                    <div className="hallmark-stat__label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities / Services */}
        <section id="services" className="hallmark-section">
          <div className="hallmark-section__inner">
            <div className="hallmark-section__head">
              <h2 className="hallmark-section__title">What I build</h2>
            </div>
            <div className="hallmark-caps">
              {DATA.services.map((service, idx) => {
                const isExpanded = expandedService === idx;
                return (
                  <div key={idx} className="hallmark-cap">
                    <button
                      type="button"
                      className="hallmark-cap__head"
                      onClick={() => {
                        sound.playClick();
                        setExpandedService(isExpanded ? null : idx);
                      }}
                      onMouseEnter={() => setExpandedService(idx)}
                    >
                      <span className="hallmark-cap__title">{service.title}</span>
                      <span className="hallmark-cap__sub">{service.subtitle}</span>
                    </button>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="hallmark-cap__body"
                        >
                          <p className="hallmark-cap__desc">{service.description}</p>
                          <div className="hallmark-cap__skills">
                            {service.skills.map((skill, i) => {
                              const iconClass = getTechIcon(skill);
                              return (
                                <span key={i} className="hallmark-tech__chip">
                                  {iconClass ? <i className={`${iconClass} text-xs`} /> : <span className="hallmark-dot" />}
                                  <span>{skill}</span>
                                </span>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <section id="experience" className="hallmark-section">
          <div className="hallmark-section__inner">
            <div className="hallmark-section__head">
              <h2 className="hallmark-section__title">My journey</h2>
            </div>
            <div className="hallmark-timeline">
              {DATA.experience.map((exp, idx) => {
                const isExpanded = expandedExperience === idx;
                return (
                  <div key={idx} className="hallmark-timeline__item">
                    <div className="hallmark-timeline__when">
                      <div className="hallmark-timeline__period num">{exp.period}</div>
                    </div>
                    <div className="hallmark-timeline__rail">
                      <div className="hallmark-timeline__node" />
                    </div>
                    <div className="hallmark-timeline__what">
                      <h3 className="hallmark-timeline__role">{exp.role}</h3>
                      <div className="hallmark-timeline__company">{exp.company}</div>
                      <p className="hallmark-timeline__desc">{exp.description}</p>
                      {exp.highlights && exp.highlights.length > 0 && (
                        <div>
                          <button
                            type="button"
                            onClick={() => {
                              sound.playClick();
                              setExpandedExperience(isExpanded ? null : idx);
                            }}
                            className="hallmark-timeline__toggle"
                          >
                            <span>{isExpanded ? 'Hide achievements' : 'Key achievements'}</span>
                            <span className="num">({exp.highlights.length})</span>
                          </button>
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.ul
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="hallmark-timeline__highlights"
                              >
                                {exp.highlights.map((h, i) => (
                                  <li key={i}>{h}</li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Recognition / Certifications */}
        <section className="hallmark-section">
          <div className="hallmark-section__inner">
            <div className="hallmark-section__head">
              <h2 className="hallmark-section__title">Recognition</h2>
            </div>
            <div className="hallmark-recognition">
              {DATA.recognition.map((item, idx) => (
                <div key={idx} className="hallmark-recognition__item">
                  <div className="hallmark-recognition__id num">{item.id}</div>
                  <div className="hallmark-recognition__body">
                    <div className="hallmark-recognition__award">{item.award}</div>
                    <h3 className="hallmark-recognition__title">{item.title}</h3>
                    <div className="hallmark-recognition__event">{item.event}</div>
                    <p className="hallmark-recognition__quote">“{item.quote}”</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio / Projects */}
        <section id="work" className="hallmark-section">
          <div className="hallmark-section__inner">
            <div className="hallmark-section__head hallmark-section__head--split">
              <h2 className="hallmark-section__title">Featured Projects</h2>
              <a href={DATA.links.github} target="_blank" rel="noreferrer" className="hallmark-section__more">
                GitHub Repositories ({DATA.stats[0].value}) <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="hallmark-filters">
              {projectCategories.map((cat, i) => (
                <button
                  key={i}
                  onClick={() => {
                    sound.playClick();
                    setSelectedCategory(cat);
                  }}
                  className={`hallmark-filter hallmark-control ${selectedCategory === cat ? 'hallmark-filter--active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="hallmark-projects">
              {filteredProjects.map((project) => (
                <motion.div 
                  layout
                  key={project.id + project.title}
                  id={`project-${project.id}`}
                  data-project-id={project.id}
                  data-important={project.featured ? "true" : undefined}
                  data-important-title={project.featured ? project.title : undefined}
                  initial={{ opacity: 0, scale: 0.97, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } }}
                  viewport={{ once: true }}
                  className={`hallmark-project ${project.featured ? 'hallmark-project--featured' : ''}`}
                >
                  <div className="hallmark-project__top">
                    <span className="hallmark-project__id num">#{project.id}</span>
                    {project.featured && (
                      <span className="hallmark-project__flag">
                        <Sparkles size={10} />
                        <span>Critical asset</span>
                      </span>
                    )}
                    <span className="hallmark-project__cat">{project.category}</span>
                  </div>

                  <h3 className="hallmark-project__title">{project.title}</h3>
                  
                  <p className="hallmark-project__desc">{project.description}</p>

                  {project.metrics && project.metrics.length > 0 && (
                    <div className="hallmark-project__metrics">
                      {project.metrics.map((m, idx) => (
                        <div key={idx} className="hallmark-project__metric">
                          <span className="hallmark-project__metric-value num">{m.value}</span>
                          <span className="hallmark-project__metric-label">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {project.highlights && project.highlights.length > 0 && (
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          sound.playClick();
                          setExpandedProjectHighlights(prev => ({ ...prev, [project.id]: !prev[project.id] }));
                        }}
                        className="hallmark-timeline__toggle"
                      >
                        <span>{expandedProjectHighlights[project.id] ? 'Hide highlights' : 'Key highlights'}</span>
                        <span className="num">({project.highlights.length})</span>
                      </button>
                      <AnimatePresence>
                        {expandedProjectHighlights[project.id] && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="hallmark-project__highlights"
                          >
                            {project.highlights.map((h, i) => (
                              <div key={i} className="hallmark-project__highlight">
                                <span className="hallmark-project__bullet">▹</span>
                                <span>{h}</span>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}

                  <div className="hallmark-project__tools">
                    {project.tools.map((tool, i) => {
                      const iconClass = getTechIcon(tool);
                      return (
                        <span key={i} className="hallmark-tech__chip">
                          {iconClass ? <i className={`${iconClass} text-xs`} /> : <span className="hallmark-dot" />}
                          <span>{tool}</span>
                        </span>
                      );
                    })}
                  </div>

                  <div className="hallmark-project__actions">
                    <button
                      onClick={() => {
                        sound.playClick();
                        setSelectedProjectForDetail(project);
                      }}
                      className="hallmark-btn hallmark-btn--sm"
                    >
                      <Layers size={13} />
                      <span>Inspect Architecture</span>
                    </button>

                    <a
                      href={project.linkUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => sound.playPop()}
                      className="hallmark-btn hallmark-btn--ghost hallmark-btn--sm"
                    >
                      <Github size={14} />
                      <span>{project.linkText}</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => sound.playPop()}
                        className="hallmark-btn hallmark-btn--sm"
                      >
                        <ExternalLink size={14} />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack & Expertise */}
        <section id="skills" className="hallmark-section">
          <div className="hallmark-section__inner">
            <div className="hallmark-section__head hallmark-section__head--split">
              <h2 className="hallmark-section__title">Tools of the trade</h2>
              <p className="hallmark-section__lead">Full-spectrum stack across cloud infrastructure, container orchestration, CI/CD automation, and AI-driven web applications.</p>
            </div>

            <div className="hallmark-tech__tabs" role="tablist">
              <button
                role="tab"
                aria-selected={activeTechCategory === "all"}
                onClick={() => {
                  sound.playClick();
                  setActiveTechCategory("all");
                }}
                className={`hallmark-tech__tab hallmark-control ${activeTechCategory === "all" ? 'hallmark-tech__tab--active' : ''}`}
              >
                <Layers size={14} />
                <span>All Domains ({DATA.categorizedTechStack.reduce((acc, cat) => acc + cat.skills.length, 0)})</span>
              </button>

              {DATA.categorizedTechStack.map((group, idx) => {
                const isActive = activeTechCategory === idx;
                return (
                  <button
                    key={idx}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      sound.playClick();
                      setActiveTechCategory(idx);
                    }}
                    className={`hallmark-tech__tab hallmark-control ${isActive ? 'hallmark-tech__tab--active' : ''}`}
                  >
                    {getCategoryIcon(group.category)}
                    <span>{group.category}</span>
                    <span className="hallmark-tech__count">{group.skills.length}</span>
                  </button>
                );
              })}
            </div>

            <div className="hallmark-tech__panel">
              {activeTechCategory === "all" ? (
                <div className="hallmark-tech__grid">
                  {DATA.categorizedTechStack.map((group, idx) => (
                    <div key={idx} className="hallmark-tech__card">
                      <div className="hallmark-tech__card-head">
                        <div className="hallmark-tech__card-icon">{getCategoryIcon(group.category)}</div>
                        <div>
                          <h3 className="hallmark-tech__card-title">{group.category}</h3>
                          <div className="hallmark-tech__card-count">{group.skills.length} technologies</div>
                        </div>
                      </div>
                      <div className="hallmark-tech__chips">
                        {group.skills.map((tech, i) => {
                          const iconClass = getTechIcon(tech);
                          return (
                            <span key={i} className="hallmark-tech__chip">
                              {iconClass ? <i className={`${iconClass} text-sm`} /> : <span className="hallmark-dot" />}
                              <span>{tech}</span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="hallmark-tech__single">
                  <div className="hallmark-tech__single-head">
                    <div className="hallmark-tech__card-icon">{getCategoryIcon(DATA.categorizedTechStack[activeTechCategory].category)}</div>
                    <div>
                      <div className="hallmark-tech__eyebrow">Selected domain</div>
                      <h3 className="hallmark-tech__single-title">{DATA.categorizedTechStack[activeTechCategory].category}</h3>
                    </div>
                    <div className="hallmark-tech__single-count">
                      {DATA.categorizedTechStack[activeTechCategory].skills.length} core tools configured
                    </div>
                  </div>
                  <div className="hallmark-tech__chips hallmark-tech__chips--lg">
                    {DATA.categorizedTechStack[activeTechCategory].skills.map((tech, i) => {
                      const iconClass = getTechIcon(tech);
                      return (
                        <span key={i} className="hallmark-tech__chip">
                          {iconClass ? <i className={`${iconClass} text-sm`} /> : <span className="hallmark-dot" />}
                          <span>{tech}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

      </motion.main>

      {/* Footer & Contact Section */}
      <footer id="contact" className="hallmark-footer">
        <div className="hallmark-footer__mast">
          <a href="#landing" className="hallmark-footer__wordmark">{DATA.name}</a>
          <nav className="hallmark-footer__nav">
            <a href="#about" className="hallmark-footer__link">About</a>
            <a href="#github-live" className="hallmark-footer__link">GitHub Live</a>
            <a href="#services" className="hallmark-footer__link">Capabilities</a>
            <a href="#experience" className="hallmark-footer__link">Experience</a>
            <a href="#work" className="hallmark-footer__link">Projects</a>
            <a href="#skills" className="hallmark-footer__link">Tech Stack</a>
            <a href="#contact" className="hallmark-footer__link">Contact</a>
          </nav>
        </div>

        <div className="hallmark-footer__cta">
          <div className="hallmark-section__head hallmark-section__head--split">
            <h2 className="hallmark-section__title">Let’s build intelligent software worth shipping.</h2>
            <div className="hallmark-hero__actions">
              <button 
                id="contact-connect"
                data-important="true"
                data-important-title="Connect / Hire"
                onClick={() => {
                  sound.playOpenModal();
                  setIsContactOpen(true);
                }}
                className="hallmark-btn"
              >
                <Mail size={16} />
                <span>{DATA.email}</span>
              </button>

              <a 
                id="contact-phone"
                data-important="true"
                data-important-title="Call / WhatsApp"
                href={`tel:${DATA.phoneRaw}`}
                onClick={handleCopyPhone}
                className="hallmark-btn hallmark-btn--line"
              >
                <Phone size={16} />
                <span>{DATA.phone}</span>
              </a>

              <button 
                id="contact-copy-email"
                data-important="true"
                data-important-title="Copy Email"
                onClick={handleCopyEmail}
                className="hallmark-btn hallmark-btn--ghost hallmark-btn--icon"
              >
                <Copy size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="hallmark-footer__legal">
          <div>&copy; {new Date().getFullYear()} {DATA.name}. Live Resume 2.0. {DATA.phone}</div>
          <button onClick={scrollToTop} className="hallmark-to-top">
            Back to top
          </button>
        </div>
      </footer>

      {/* Interactive Modals */}
      <ResumeIntelligenceModal
        isOpen={isResumeIntelligenceOpen}
        onClose={() => setIsResumeIntelligenceOpen(false)}
        onNavigateToSection={handleNavigateToSectionWithHighlight}
        onOpenProjectDetail={handleOpenProjectModal}
        initialTab={intelligenceInitialTab}
        initialQuery={intelligenceInitialQuery}
      />

      <AICopilotModal
        isOpen={isAICopilotOpen}
        onClose={() => setIsAICopilotOpen(false)}
        onOpenContact={() => {
          setIsAICopilotOpen(false);
          setIsContactOpen(true);
        }}
        onOpenProject={handleOpenProjectModal}
      />

      <ProjectDetailModal
        project={selectedProjectForDetail}
        isOpen={!!selectedProjectForDetail}
        onClose={() => setSelectedProjectForDetail(null)}
      />

      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onOpenAI={() => setIsAICopilotOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        onSelectProject={handleOpenProjectModal}
        onOpenResumeIntelligence={(tab, query) => handleOpenResumeIntelligence(tab, query)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <ResumePreviewModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
