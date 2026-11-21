import { useEffect, useState } from 'react';
import { ArrowUpRight, Command, FileDown, Mail, MapPin, Phone } from 'lucide-react';
import { DATA, type Project } from './data';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { ContactModal } from './components/ContactModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ResumePreviewModal } from './components/ResumePreviewModal';

const featuredProject = DATA.projects.find((project) => project.id === '03') ?? DATA.projects[0];
const featuredProjects = DATA.projects.filter((project) => project.featured).slice(0, 4);
const education = DATA.experience.find((item) => item.role.startsWith('B.Tech'));
const openSource = DATA.experience.find((item) => item.role === 'CNCF Open Source Contributor');
const professionalExperience = DATA.experience.filter((item) => item !== education && item !== openSource);
const projectCategories = ['All', ...new Set(featuredProjects.map((project) => project.category))];

function projectSummary(description: string) {
  const firstSentence = description.match(/[^.!?]+[.!?]?/)?.[0] ?? description;
  const words = firstSentence.trim().split(/\s+/);
  return words.length > 7 ? `${words.slice(0, 7).join(' ')}…` : firstSentence;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isCommandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [isContactOpen, setContactOpen] = useState(false);
  const [isResumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandPaletteOpen(true);
      }
      if (event.key === 'Escape') {
        setCommandPaletteOpen(false);
        setContactOpen(false);
        setResumeOpen(false);
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const visibleProjects = featuredProjects
    .filter((project) => selectedCategory === 'All' || project.category === selectedCategory);

  return (
    <div className="site-shell" id="top">
      <header className="site-header container">
        <a className="wordmark" href="#top" aria-label={`${DATA.name}, home`}>
          <span>{DATA.name}</span>
          <span className="wordmark__detail">Live resume</span>
        </a>
        <nav className="primary-nav" aria-label="Primary navigation">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#technical-stack">Technical stack</a>
          <a href="#credentials">Credentials</a>
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="button button--quiet command-trigger"
            onClick={() => setCommandPaletteOpen(true)}
            aria-label="Open section navigation"
          >
            <Command size={15} aria-hidden="true" />
            <span>Sections</span>
            <kbd>⌘ K</kbd>
          </button>
          <a className="button button--primary" href="/resume.pdf" download>
            <FileDown size={16} aria-hidden="true" />
            Resume PDF
          </a>
        </div>
      </header>

      <main>
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero__copy">
            <h1 id="hero-title">AI systems, shipped securely.</h1>
            <p className="hero__summary">
              Full-stack engineering, cloud platforms, and secure delivery pipelines.
            </p>
            <div className="hero__actions">
              <button className="button button--primary" type="button" onClick={() => setContactOpen(true)}>
                <Mail size={16} aria-hidden="true" />
                Contact
              </button>
              <button className="button button--secondary" type="button" onClick={() => setResumeOpen(true)}>
                View resume
              </button>
            </div>
          </div>

          {featuredProject && (
            <figure className="ledger">
              {featuredProject.metrics?.[0] && (
                <figcaption className="ledger__measure">
                  <span className="ledger__project">{featuredProject.title}</span>
                  <strong>{featuredProject.metrics[0].value}</strong>
                  <span>{featuredProject.metrics[0].label}</span>
                </figcaption>
              )}
            </figure>
          )}
        </section>

        <section className="resume-section" id="profile" aria-labelledby="profile-title">
          <div className="section-inner container">
            <div className="section-heading">
              <h2 id="profile-title">Engineering profile</h2>
            </div>
            <p className="profile-summary">{DATA.about}</p>
            <div className="profile-details">
              <p>{DATA.status}. {DATA.availability}.</p>
              <span><MapPin size={15} aria-hidden="true" />{DATA.location}</span>
              <a href={`tel:${DATA.phoneRaw}`}><Phone size={15} aria-hidden="true" />{DATA.phone}</a>
            </div>
          </div>
        </section>

        <section className="resume-section" id="experience" aria-labelledby="experience-title">
          <div className="section-inner container">
            <div className="section-heading">
              <h2 id="experience-title">Experience and education</h2>
            </div>
            <div className="record-list">
              {professionalExperience.map((item) => (
                <article className="record" key={`${item.role}-${item.company}`}>
                  <div className="record__date">{item.period}</div>
                  <div className="record__body">
                    <h3>{item.role}</h3>
                    <p className="record__organization">{item.company}</p>
                    {item.location && <p className="record__organization">{item.location}</p>}
                    <p>{item.description.match(/[^.!?]+[.!?]?/)?.[0] ?? item.description}</p>
                  </div>
                </article>
              ))}
              {education && (
                <article className="record" id="education">
                  <div className="record__date">{education.period}</div>
                  <div className="record__body">
                    <h3>{education.role}</h3>
                    <p className="record__organization">{education.company}</p>
                    <p>{education.description.split('. ')[0]}.</p>
                  </div>
                </article>
              )}
            </div>
          </div>
        </section>

        <section className="resume-section" id="projects" aria-labelledby="projects-title">
          <div className="section-inner container">
            <div className="section-heading section-heading--split">
              <div>
                <h2 id="projects-title">Selected projects</h2>
              </div>
              <a className="text-link" href={DATA.links.github} target="_blank" rel="noopener noreferrer">
                All repositories <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="filter-list" aria-label="Filter projects by category">
              {projectCategories.map((category) => (
                <button
                  className={`filter-button${selectedCategory === category ? ' filter-button--active' : ''}`}
                  type="button"
                  key={category}
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="project-list">
              {visibleProjects.map((project) => (
                <article className="project" key={project.id}>
                  <h3>{project.title}</h3>
                  <div className="project__meta">
                    <span>{project.id}</span>
                    <span>{project.category}</span>
                  </div>
                  <p className="project__description">
                    {projectSummary(project.description)}
                  </p>
                  <ul className="tag-list" aria-label={`${project.title} technologies`}>
                    {project.tools.slice(0, 3).map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                  <div className="project__actions">
                    <button className="text-link" type="button" onClick={() => setSelectedProject(project)}>
                      Architecture notes <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                    <a className="text-link" href={project.linkUrl} target="_blank" rel="noopener noreferrer">
                      Repository <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    {project.liveUrl && (
                      <a className="text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        Live project <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="resume-section" id="technical-stack" aria-labelledby="stack-title">
          <div className="section-inner container">
            <div className="section-heading">
              <h2 id="stack-title">Technical stack</h2>
            </div>
            <div className="stack-grid">
              {DATA.categorizedTechStack.map((group) => (
                <section className="stack-group" key={group.category} aria-label={group.category}>
                  <h3>{group.category}</h3>
                  <ul className="tag-list">
                    {group.skills.slice(0, 3).map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </section>
              ))}
            </div>
            <details className="stack-more">
              <summary>Show additional technologies</summary>
              <div className="stack-grid">
                {DATA.categorizedTechStack.map((group) => (
                  <section className="stack-group" key={group.category} aria-label={`${group.category} additional tools`}>
                    <h3>{group.category}</h3>
                    <ul className="tag-list">
                      {group.skills.slice(3).map((skill) => <li key={skill}>{skill}</li>)}
                    </ul>
                  </section>
                ))}
              </div>
            </details>
          </div>
        </section>

        <section className="resume-section" id="credentials" aria-labelledby="credentials-title">
          <div className="section-inner container">
            <div className="section-heading">
              <h2 id="credentials-title">Credentials and open source</h2>
            </div>
            <div className="credential-grid">
              <div className="credential-list">
                <h3>Certifications and recognition</h3>
                {DATA.recognition.map((item) => (
                  <article className="credential" key={item.id}>
                    <p className="credential__status">{item.award}</p>
                    <h4>{item.title}</h4>
                  </article>
                ))}
              </div>
              {openSource && (
                <article className="open-source">
                  <h3>{openSource.role}</h3>
                  <p className="record__organization">{openSource.period}</p>
                  <p>{openSource.description.match(/[^.!?]+[.!?]?/)?.[0] ?? openSource.description}</p>
                  {openSource.highlights && (
                    <ul className="detail-list">
                      <li>{openSource.highlights[0]}</li>
                    </ul>
                  )}
                  <a
                    className="text-link"
                    href="https://github.com/Majidullask04"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open source profile <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </article>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div>
            <h2>Talk about the work.</h2>
            <p>{DATA.email} / {DATA.phone}</p>
          </div>
          <div className="footer-actions">
            <button className="button button--primary" type="button" onClick={() => setContactOpen(true)}>
              Contact
            </button>
            <a className="button button--secondary" href="/resume.pdf" download>
              <FileDown size={16} aria-hidden="true" />
              Download PDF
            </a>
            <a href={DATA.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={DATA.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
        <div className="container site-footer__legal">
          <span>{DATA.name}</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>

      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenContact={() => setContactOpen(true)}
      />
      <ContactModal isOpen={isContactOpen} onClose={() => setContactOpen(false)} />
      <ResumePreviewModal isOpen={isResumeOpen} onClose={() => setResumeOpen(false)} />
      <ProjectDetailModal
        project={selectedProject}
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
