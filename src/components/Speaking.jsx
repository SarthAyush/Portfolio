import { motion } from "framer-motion";
import { Mic, MapPin, Calendar, ExternalLink } from "lucide-react";
import "./styles/Speaking.css";

const engagements = [
  {
    id: "world-tour-mumbai",
    title: "Building Autonomous Retail Agents with Agentforce & Data Cloud",
    event: "Salesforce World Tour Mumbai",
    role: "Hackathon Finalist & Speaker",
    location: "Mumbai, India",
    date: "2025",
    description: "Presented our live hackathon finalist solution uniting retail data streams and autonomous agents on stage.",
    link: "https://trailblazer.me/id/sarthaksaxena2004",
  },
  {
    id: "trailblazer-community-meetup",
    title: "Demystifying LWC & Apex Integration Patterns",
    event: "Trailblazer Community Meetup",
    role: "Guest Speaker",
    location: "Noida, India",
    date: "2025",
    description: "Walked local developers through best practices for secure REST integrations and reactive component state management.",
    link: "https://trailblazer.me/id/sarthaksaxena2004",
  },
  {
    id: "university-tech-talk",
    title: "Career Pathways in Enterprise Cloud & Salesforce Development",
    event: "Engineering Guest Lecture",
    role: "Keynote Speaker",
    location: "Online / Hybrid",
    date: "2024",
    description: "Shared insights on transitioning from computer science engineering into enterprise Salesforce development and AI solutions.",
    link: "https://trailblazer.me/id/sarthaksaxena2004",
  },
];

export default function Speaking() {
  return (
    <section id="speaking" className="speaking-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="label">Community &amp; Events</p>
        <h2>Speaking &amp; Engagements</h2>
      </motion.div>

      <div className="speaking-timeline">
        {engagements.map((item, index) => (
          <motion.div
            key={item.id}
            className="speaking-card"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="speaking-icon">
              <Mic size={22} />
            </div>
            <div className="speaking-content">
              <div className="speaking-meta">
                <span className="speaking-role">{item.role}</span>
                <span className="speaking-date"><Calendar size={13} /> {item.date}</span>
              </div>
              <h3 className="speaking-title">{item.title}</h3>
              <p className="speaking-event">
                <strong>{item.event}</strong> · <span className="speaking-location"><MapPin size={13} /> {item.location}</span>
              </p>
              <p className="speaking-desc">{item.description}</p>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="speaking-link"
              >
                <ExternalLink size={14} /> Learn more
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}