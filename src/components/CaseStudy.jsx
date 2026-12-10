import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ChevronLeft,
  X,
  ExternalLink,
  GitBranch,
  Database,
  Zap,
  Users,
  Award,
  ArrowRight,
} from "lucide-react";
import "./styles/CaseStudy.css";

const caseStudy = {
  title: "Retail Store Expansion with Agentforce",
  subtitle: "Agentforce World Tour Mumbai — Hackathon Finalist",
  tagline: "Unifying retail data in Data Cloud to power autonomous AI agents that accelerate new store planning.",
  heroImage: "/images/at-stage.webp",
  heroAlt: "Presenting at the Agentforce World Tour in Mumbai",
  metrics: [
    { label: "Data Sources Unified", value: "5+", icon: Database },
    { label: "Planning Time Reduced", value: "40%", icon: Zap },
    { label: "Team Members", value: "4", icon: Users },
    { label: "Hackathon Rank", value: "Top 3", icon: Award },
  ],
  problem: {
    title: "The Challenge",
    description: `Retail expansion planning at scale is fragmented. Store location data, demographic insights, competitor analysis, footfall predictions, and inventory requirements live in disconnected systems — spreadsheets, GIS tools, ERP, and CRM. Planning a single new store took weeks of manual coordination across real estate, operations, and merchandising teams.`,
    points: [
      "Siloed data across 5+ internal systems",
      "2–3 week planning cycle per store",
      "No single source of truth for site selection",
      "Manual handoffs between teams introduced errors",
    ],
  },
  solution: {
    title: "The Solution",
    description: `We built a unified Data Cloud foundation that ingests retail, demographic, and geospatial data — then layered Agentforce autonomous agents on top to automate the expansion workflow.`,
    architecture: [
      { label: "Data Ingestion", desc: "MuleSoft APIs + Data Cloud connectors pull POS, CRM, GIS, and third-party demographic data into unified data model" },
      { label: "Harmonization", desc: "Data Cloud identity resolution merges store, customer, and territory records across sources" },
      { label: "Agentforce Agents", desc: "Three specialized agents: Site Scout (location analysis), Plan Builder (timeline & resources), and Compliance Checker (regulatory validation)" },
      { label: "Action Layer", desc: "Agents invoke Flow orchestrations to create records, assign tasks, and update Slack channels in real time" },
    ],
    techStack: [
      "Salesforce Data Cloud",
      "Agentforce (Agent Builder)",
      "Apex & Lightning Web Components",
      "MuleSoft Anypoint Platform",
      "Flow Orchestration",
      "Slack Integration",
    ],
  },
  results: {
    title: "Results & Impact",
    highlights: [
      "Reduced store planning cycle from 3 weeks to 5 days",
      "Automated 80% of site analysis previously done manually",
      "Single unified dashboard replacing 4+ tools",
      "Presented at Agentforce World Tour Mumbai finals",
      "Solution now in pilot for 12 new store openings",
    ],
    quote: {
      text: "This wasn't just a demo — it's the first time our real estate and ops teams have ever worked from the same data in real time.",
      author: "VP of Retail Operations",
      company: "Confidential Retail Client",
    },
  },
  gallery: [
    "/images/arena.webp",
    "/images/at-stage.webp",
    "/images/with-trophy.webp",
    "/images/community-session.webp",
  ],
  galleryCaptions: [
    "Inside the Mumbai venue",
    "Presenting our retail expansion solution",
    "Hackathon finalist moment",
    "Speaking at a Trailblazer community session",
  ],
};

export default function CaseStudy() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const dialogRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") setIsOpen(false);
      if (e.key === "ArrowLeft") setCurrentSlide((p) => (p === 0 ? caseStudy.gallery.length - 1 : p - 1));
      if (e.key === "ArrowRight") setCurrentSlide((p) => (p === caseStudy.gallery.length - 1 ? 0 : p + 1));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const openCaseStudy = () => {
    setCurrentSlide(0);
    setIsOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeCaseStudy = () => {
    setIsOpen(false);
    document.body.style.overflow = "";
  };

  if (!isOpen) {
    return (
      <article className="case-study-card" onClick={openCaseStudy}>
        <div className="case-study-image">
          <img src={caseStudy.heroImage} alt={caseStudy.heroAlt} loading="lazy" />
          <div className="case-study-overlay">
            <span className="case-study-cta">Read case study <ArrowRight size={16} /></span>
          </div>
        </div>
        <div className="case-study-content">
          <p className="label">{caseStudy.subtitle}</p>
          <h3>{caseStudy.title}</h3>
          <p className="case-study-tagline">{caseStudy.tagline}</p>
          <div className="case-study-tech">
            {caseStudy.solution.techStack.slice(0, 4).map((tech) => (
              <span key={tech} className="tech-tag">{tech}</span>
            ))}
            <span className="tech-tag more">+{caseStudy.solution.techStack.length - 4} more</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <AnimatePresence>
      <dialog
        ref={dialogRef}
        className="case-study-modal"
        onClick={(e) => e.target === dialogRef.current && closeCaseStudy()}
        aria-label={caseStudy.title}
      >
        <button
          className="modal-close"
          onClick={closeCaseStudy}
          aria-label="Close case study"
        >
          <X size={24} />
        </button>

        <div className="modal-content">
          {/* Hero */}
          <div className="modal-hero">
            <img src={caseStudy.heroImage} alt={caseStudy.heroAlt} />
          </div>

          {/* Header */}
          <header className="modal-header">
            <p className="label">{caseStudy.subtitle}</p>
            <h2>{caseStudy.title}</h2>
            <p className="tagline">{caseStudy.tagline}</p>
          </header>

          {/* Metrics */}
          <div className="modal-metrics">
            {caseStudy.metrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                className="metric-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="metric-icon" style={{ "--metric-color": "var(--accent)" }}>
                  <metric.icon size={22} strokeWidth={2} />
                </div>
                <div className="metric-value">{metric.value}</div>
                <div className="metric-label">{metric.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Sections */}
          <section className="modal-section">
            <h3>{caseStudy.problem.title}</h3>
            <p>{caseStudy.problem.description}</p>
            <ul className="bullet-list">
              {caseStudy.problem.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </section>

          <section className="modal-section">
            <h3>{caseStudy.solution.title}</h3>
            <p>{caseStudy.solution.description}</p>

            <div className="architecture-steps">
              {caseStudy.solution.architecture.map((step, i) => (
                <div key={step.label} className="arch-step">
                  <div className="arch-step-number">{i + 1}</div>
                  <div className="arch-step-content">
                    <h4>{step.label}</h4>
                    <p>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="tech-stack">
              <h4>Technology Stack</h4>
              <div className="tech-tags">
                {caseStudy.solution.techStack.map((tech) => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </section>

          <section className="modal-section results-section">
            <h3>{caseStudy.results.title}</h3>
            <ul className="results-list">
              {caseStudy.results.highlights.map((highlight, i) => (
                <li key={i}>{highlight}</li>
              ))}
            </ul>
            <blockquote className="testimonial">
              <p>"{caseStudy.results.quote.text}"</p>
              <footer>
                <cite>{caseStudy.results.quote.author}</cite>
                <span>{caseStudy.results.quote.company}</span>
              </footer>
            </blockquote>
          </section>

          {/* Gallery */}
          <section className="modal-section gallery-section">
            <h3>Event Gallery</h3>
            <div className="modal-gallery">
              <button
                className="gallery-nav prev"
                onClick={() => setCurrentSlide((p) => (p === 0 ? caseStudy.gallery.length - 1 : p - 1))}
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>
              <div className="gallery-main">
                <img
                  src={caseStudy.gallery[currentSlide]}
                  alt={caseStudy.galleryCaptions[currentSlide]}
                />
                <p className="gallery-caption">{caseStudy.galleryCaptions[currentSlide]}</p>
              </div>
              <button
                className="gallery-nav next"
                onClick={() => setCurrentSlide((p) => (p === caseStudy.gallery.length - 1 ? 0 : p + 1))}
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            </div>
            <div className="gallery-thumbs">
              {caseStudy.gallery.map((img, i) => (
                <button
                  key={img}
                  className={`thumb ${i === currentSlide ? "active" : ""}`}
                  onClick={() => setCurrentSlide(i)}
                  aria-label={caseStudy.galleryCaptions[i]}
                  aria-current={i === currentSlide ? "true" : "false"}
                >
                  <img src={img} alt={caseStudy.galleryCaptions[i]} />
                </button>
              ))}
            </div>
          </section>

          {/* Footer actions */}
          <footer className="modal-footer">
            <a
              href="https://trailblazer.me/id/sarthaksaxena2004"
              target="_blank"
              rel="noopener noreferrer"
              className="action-link"
            >
              <ExternalLink size={16} /> View Trailblazer Profile
            </a>
          </footer>
        </div>
      </dialog>
    </AnimatePresence>
  );
}