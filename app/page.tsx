"use client";

import Link from "next/link";
import type { CSSProperties, FormEvent } from "react";
import { useMemo, useState } from "react";
import {
  capabilityHighlights,
  experience,
  getVimeoId,
  getVimeoThumbnail,
  heroCapabilities,
  portfolioCategories,
  profile,
  projects,
  skillGroups,
  type PortfolioCategory,
  type Project,
} from "@/app/data/projects";

const heroFocusItems = [
  {
    label: "Visual fidelity",
    detail: "Shaders, lighting, materials",
    strength: "92%",
  },
  {
    label: "Runtime performance",
    detail: "Profiling, draw calls, assets",
    strength: "96%",
  },
  {
    label: "Platform delivery",
    detail: "AR, VR, WebGL, Quest, PC, Mobile, WebAR",
    strength: "88%",
  },
  {
    label: "Artist workflows",
    detail: "Prefabs, tools, pipeline support",
    strength: "90%",
  },
];

export default function Home() {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("Featured");
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return projects.filter((project) => {
      const categoryMatch = project.categories.includes(activeCategory);
      const searchable = [
        project.title,
        project.category,
        project.summary,
        project.role,
        project.platform,
        project.engine,
        ...project.tools,
        ...project.categories,
      ]
        .join(" ")
        .toLowerCase();

      return categoryMatch && searchable.includes(normalizedQuery);
    });
  }, [activeCategory, query]);

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const contactForm = event.currentTarget;
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setFormStatus("Please complete your name, email, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormStatus("Please enter a valid email address.");
      return;
    }

    if (!profile.email) {
      setFormStatus("Validated. Opening the contact profile.");
      window.open(profile.twineProfile, "_blank", "noopener,noreferrer");
      return;
    }

    setIsSending(true);
    setFormStatus("Sending your message...");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _replyto: email,
            _subject: `Portfolio inquiry from ${name}`,
            _template: "table",
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Message delivery failed.");
      }

      contactForm.reset();
      setFormStatus(
        "Message sent. If this is the first test, please confirm the FormSubmit email in your Gmail inbox.",
      );
    } catch {
      setFormStatus(
        `The message could not be sent automatically. Please email me directly at ${profile.email}.`,
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <main>
      <header className="siteHeader">
        <a className="brand" href="#top" aria-label="Shahanawaz Khan home">
          <span>SK</span>
          <strong>Technical Artist</strong>
        </a>
        <button
          className="menuButton"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "navLinks open" : "navLinks"}>
          {[
            { label: "Work", href: "#work" },
            { label: "Experience", href: "#experience" },
            { label: "Skills", href: "#skills" },
            { label: "About me", href: "#about" },
            { label: "Contact", href: "#contact" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <section id="top" className="heroSection">
        <div className="heroContent">
          <div className="heroCapabilityStrip" aria-label="Technical capabilities">
            {heroCapabilities.map((item) => (
              <span className="heroCapability" key={item.label}>
                <span className="capabilityMark" aria-hidden="true">
                  {item.mark}
                </span>
                <span>{item.label}</span>
              </span>
            ))}
          </div>
          <h1>{profile.name}</h1>
          <h2>{profile.title}</h2>
          <p className="tagline">{profile.tagline}</p>
          <p className="intro">{profile.intro}</p>

          <div className="heroActions" aria-label="Primary actions">
            <a className="button primary" href="#work">
              View My Work
            </a>
            <a className="button" href={profile.resumeUrl} download>
              Download Resume
            </a>
            <a className="button ghost" href="#contact">
              Contact Me
            </a>
          </div>

          <div className="heroMetrics" aria-label="Experience highlights">
            <Metric value="10+" label="Years shipping real-time Unity projects" />
            <Metric value="URP/HDRP" label="Rendering, lighting, and materials" />
            <Metric value="Platforms" label="AR, VR, WebGL, Quest, PC, Mobile, and WebAR" />
            <Metric value="Raipur" label="India based, remote-ready" />
          </div>
        </div>

        <div className="heroSide">
          <section className="heroFocusPanel" aria-label="Technical production focus">
            <p className="eyebrow">Production focus</p>
            <h3>Real-time visuals that stay performant.</h3>
            <div className="focusStack">
              {heroFocusItems.map((item) => (
                <div className="focusItem" key={item.label}>
                  <div>
                    <strong>{item.label}</strong>
                    <span>{item.detail}</span>
                  </div>
                  <span
                    className="focusBar"
                    style={
                      {
                        "--focus-strength": item.strength,
                      } as CSSProperties
                    }
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          </section>

          <aside className="profileSummaryCard" aria-label="Current role summary">
            <p className="eyebrow">Current work</p>
            <h3>Freelance XR Technical Artist / Technical Consultant</h3>
            <span>Oct 2025 - Present</span>
            <ul>
              <li>Unity scene setup, build readiness, and technical art delivery.</li>
              <li>Quest/mobile performance optimization across shaders, lighting, and assets.</li>
              <li>Reusable prefab/material workflows for faster artist iteration.</li>
              <li>C# integration support for interactions, UI flows, and debugging.</li>
            </ul>
          </aside>
        </div>
      </section>

      <section id="work" className="section workSection">
        <div className="sectionHeader">
          <h2>Video-first case studies across real-time platforms.</h2>
          <p>
            Filter by discipline or platform to quickly understand the
            production problems I solve and the visual improvements I deliver.
          </p>
        </div>

        <div className="workControls" aria-label="Portfolio filters">
          <label className="searchField">
            <span>Search projects</span>
            <input
              type="search"
              value={query}
              placeholder="Search shaders, WebGL, Quest, lighting..."
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>

          <div className="categoryScroller" role="list" aria-label="Project categories">
            {portfolioCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={activeCategory === category ? "chip active" : "chip"}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projectGrid" aria-live="polite">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={`${activeCategory}-${query}-${project.slug}`}
              project={project}
              cardIndex={index}
              onPreview={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {filteredProjects.length === 0 ? (
          <p className="emptyState">No projects match that filter yet.</p>
        ) : null}
      </section>

      <section id="experience" className="section experienceSection">
        <div className="sectionHeader">
          <p className="eyebrow">Experience</p>
          <h2>Senior production experience across art, technology, and performance.</h2>
          <p>
            My work sits at the point where final visuals, platform constraints,
            and team workflows meet.
          </p>
        </div>

        <div className="timeline">
          {experience.map((item) => (
            <article className="timelineItem" key={`${item.period}-${item.title}`}>
              <span>{item.period}</span>
              <div>
                <h3>{item.title}</h3>
                <strong>{item.studio}</strong>
                <p>{item.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section skillsSection">
        <div className="sectionHeader">
          <p className="eyebrow">Skills</p>
          <h2>Bridging art and technology to build polished real-time experiences.</h2>
        </div>

        <div className="skillGrid">
          {skillGroups.map((group, groupIndex) => (
            <article className="skillGroup" key={group.title}>
              <h3>{group.title}</h3>
              <div>
                {group.items.map((skill, index) => (
                  <span
                    key={skill}
                    className="skillPill"
                    style={
                      {
                        "--strength": `${94 - (index % 5) * 7 - groupIndex * 2}%`,
                      } as CSSProperties
                    }
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section aboutSection">
        <div className="aboutCopy">
          <p className="eyebrow">About me</p>
          <h2>Artistic judgment with production-minded technical problem solving.</h2>
          <p>
            I combine an artist's eye for composition, materials, lighting, and
            interaction feedback with the technical discipline required to ship
            optimized real-time experiences. I help teams identify production
            risks, translate visual goals into engine-ready systems, and keep
            performance visible throughout development.
          </p>
          <p>
            I collaborate closely with artists, developers, designers, and
            producers to improve rendering quality, optimize assets, build tools,
            define pipeline standards, and solve the small technical problems
            that quietly decide whether a project feels polished or fragile.
          </p>
        </div>
        <div className="capabilityGrid">
          {capabilityHighlights.map((item) => (
            <article key={item}>
              <span />
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section contactSection">
        <div className="contactIntro">
          <p className="eyebrow">Contact</p>
          <h2>
            Looking for an experienced Technical Artist who can bridge art,
            technology, and performance? Let's connect.
          </h2>
          <p>{profile.availability}</p>

          <div className="contactLinks" aria-label="Contact links">
            <ContactLink
              label="Email"
              value={profile.email}
              href={`mailto:${profile.email}`}
            />
            <ContactLink
              label="LinkedIn"
              value="Open profile"
              href={profile.linkedIn}
            />
            <ContactLink
              label="GitHub"
              value="SpoonbenderPro"
              href={profile.github}
            />
            <ContactLink
              label="Vimeo"
              value="Complete portfolio"
              href={profile.vimeoProfile}
            />
            <ContactLink
              label="Resume"
              value="Download"
              href={profile.resumeUrl}
              download
            />
            <ContactLink
              label="Location"
              value={profile.location}
              href="#contact"
            />
          </div>
        </div>

        <form className="contactForm" onSubmit={handleContactSubmit} noValidate>
          <label>
            Name
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Project / Studio Need
            <textarea name="message" rows={5} required />
          </label>
          <button className="button primary" type="submit" disabled={isSending}>
            {isSending ? "Sending..." : "Send Message"}
          </button>
          <p className="formStatus" role="status" aria-live="polite">
            {formStatus}
          </p>
        </form>
      </section>

      <footer className="footer">
        <span>Shahanawaz Khan</span>
        <span>Senior Technical Artist</span>
        <a href={profile.vimeoProfile} target="_blank" rel="noreferrer">
          Vimeo
        </a>
      </footer>

      {selectedProject ? (
        <VideoModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      ) : null}
    </main>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function ProjectCard({
  project,
  cardIndex,
  onPreview,
}: {
  project: Project;
  cardIndex: number;
  onPreview: () => void;
}) {
  const thumbnail = getVimeoThumbnail(project);
  const hasVideo = Boolean(getVimeoId(project.vimeoUrl));

  return (
    <article
      className={project.featured ? "projectCard featured" : "projectCard"}
      style={{ "--card-delay": `${Math.min(cardIndex, 8) * 70}ms` } as CSSProperties}
    >
      <button
        className="projectMedia"
        type="button"
        onClick={onPreview}
        aria-label={`Preview ${project.title}`}
      >
        {thumbnail ? (
          <img src={thumbnail} alt={`${project.title} Vimeo thumbnail`} loading="lazy" />
        ) : (
          <span className="generatedThumb">
            <span>{hasVideo ? project.category : "Video slot ready"}</span>
          </span>
        )}
        <span className="playButton">{hasVideo ? "Play" : "Details"}</span>
      </button>

      <div className="projectBody">
        <div className="projectTitleRow">
          <div>
            <p className="projectCategory">{project.category}</p>
            <h3>{project.title}</h3>
          </div>
          {project.featured ? <span className="featuredFlag">Featured</span> : null}
        </div>
        <p>{project.summary}</p>

        <dl className="projectMeta">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>{project.tools.slice(0, 4).join(", ")}</dd>
          </div>
          <div>
            <dt>Platform</dt>
            <dd>{project.platform}</dd>
          </div>
        </dl>

        <div className="impactRow">
          {project.results.slice(0, 2).map((result) => (
            <span key={result}>{result}</span>
          ))}
        </div>

        <div className="cardActions">
          <button type="button" className="textButton" onClick={onPreview}>
            {hasVideo ? "Watch Vimeo" : "View Details"}
          </button>
          <Link className="textButton" href={`/case-studies/${project.slug}`}>
            Case Study
          </Link>
        </div>
      </div>
    </article>
  );
}

function VideoModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const vimeoId = getVimeoId(project.vimeoUrl);
  const videoLink = project.vimeoUrl || profile.vimeoProfile;

  return (
    <div className="modalOverlay" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <div className="modalCard">
        <button
          className="modalClose"
          type="button"
          onClick={onClose}
          aria-label="Close video preview"
        >
          Close
        </button>
        <div className="modalVideo">
          {vimeoId ? (
            <iframe
              title={`${project.title} Vimeo video`}
              src={`https://player.vimeo.com/video/${vimeoId}`}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          ) : (
            <div className="videoFallback">
              <span>Video slot ready</span>
              <p>
                Paste an individual Vimeo URL into this project entry and the
                responsive player will appear here automatically.
              </p>
              <a href={videoLink} target="_blank" rel="noreferrer">
                Open Vimeo Portfolio
              </a>
            </div>
          )}
        </div>
        <div className="modalContent">
          <p className="projectCategory">{project.category}</p>
          <h2 id="modalTitle">{project.title}</h2>
          <p>{project.summary}</p>
          <div className="modalColumns">
            <div>
              <h3>Challenge</h3>
              <ul>
                {project.challenges.slice(0, 2).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Solution</h3>
              <ul>
                {project.solutions.slice(0, 2).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <Link className="button primary" href={`/case-studies/${project.slug}`}>
            View Detailed Case Study
          </Link>
        </div>
      </div>
    </div>
  );
}

function ContactLink({
  label,
  value,
  href,
  download,
}: {
  label: string;
  value: string;
  href: string;
  download?: boolean;
}) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      download={download}
    >
      <span>{label}</span>
      <strong>{value}</strong>
    </a>
  );
}
