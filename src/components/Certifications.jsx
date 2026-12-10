import { motion } from "framer-motion";
import { Award, ShieldCheck, Sparkles, Brain, Zap } from "lucide-react";

const certifications = [
  {
    id: "agentforce-specialist",
    name: "Agentforce Specialist",
    issuer: "Salesforce",
    year: "2025",
    description: "Building autonomous AI agents with Agentforce, including agent actions, topics, and Data Cloud integration.",
    skills: ["Agentforce", "Data Cloud", "Prompt Builder", "Einstein Copilot"],
    icon: Brain,
    color: "#8B5CF6",
    verifyUrl: "https://trailblazer.me/id/sarthaksaxena2004",
  },
  {
    id: "platform-app-builder",
    name: "Platform App Builder",
    issuer: "Salesforce",
    year: "2024",
    description: "Designing custom applications on the Salesforce platform, including data modeling, UI customization, and automation.",
    skills: ["Data Modeling", "Lightning App Builder", "Automation", "Security"],
    icon: ShieldCheck,
    color: "#10B981",
    verifyUrl: "https://trailblazer.me/id/sarthaksaxena2004",
  },
  {
    id: "platform-developer-1",
    name: "Platform Developer I",
    issuer: "Salesforce",
    year: "2024",
    description: "Programmatic development on Salesforce: Apex, triggers, Lightning Web Components, and testing.",
    skills: ["Apex", "LWC", "SOQL/SOSL", "Testing", "Deployment"],
    icon: Zap,
    color: "#F59E0B",
    verifyUrl: "https://trailblazer.me/id/sarthaksaxena2004",
  },
];

const rangerBadges = [
  { name: "Ranger", count: 5, description: "Earned 100+ badges on Trailhead", icon: Sparkles, color: "#FFD700" },
];

export default function Certifications() {
  return (
    <section id="certifications" className="certifications-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="label">Credentials</p>
        <h2>Certifications &amp; Honors</h2>
      </motion.div>

      <div className="certifications-grid">
        {certifications.map((cert, index) => (
          <motion.article
            key={cert.id}
            className="cert-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1 }}
            style={{ "--cert-color": cert.color }}
          >
            <div className="cert-header">
              <div
                className="cert-icon"
                style={{ background: `${cert.color}20`, color: cert.color }}
              >
                <cert.icon size={28} strokeWidth={2} />
              </div>
              <div className="cert-meta">
                <span className="cert-issuer">{cert.issuer}</span>
                <time className="cert-year" dateTime={cert.year}>
                  {cert.year}
                </time>
              </div>
            </div>
            <h3 className="cert-name">{cert.name}</h3>
            <p className="cert-description">{cert.description}</p>
            <ul className="cert-skills">
              {cert.skills.map((skill) => (
                <li key={skill} style={{ borderColor: `${cert.color}40` }}>
                  {skill}
                </li>
              ))}
            </ul>
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-verify"
            >
              Verify on Trailhead →
            </a>
          </motion.article>
        ))}
      </div>

      <motion.div
        className="ranger-section"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h3>Trailhead Achievements</h3>
        <div className="ranger-badges">
          {rangerBadges.map((badge) => (
            <div key={badge.name} className="ranger-badge" style={{ "--badge-color": badge.color }}>
              <div className="ranger-icon" style={{ background: `${badge.color}20`, color: badge.color }}>
                <badge.icon size={24} strokeWidth={2.5} />
              </div>
              <div className="ranger-info">
                <span className="ranger-count">{badge.count}×</span>
                <span className="ranger-label">{badge.name}</span>
                <p className="ranger-desc">{badge.description}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}