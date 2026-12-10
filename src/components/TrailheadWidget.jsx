import { motion } from "framer-motion";
import { Award, Zap, BookOpen, Star } from "lucide-react";
import "./styles/Trailhead.css";

const stats = [
  { label: "Badges", value: "115", icon: Award },
  { label: "Points", value: "145,000", icon: Zap },
  { label: "Superbadges", value: "12", icon: Star },
  { label: "Trailmixes", value: "15", icon: BookOpen },
];

export default function TrailheadWidget() {
  return (
    <section id="trailhead" className="trailhead-section">
      <motion.div
        className="trailhead-container"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <div className="trailhead-header">
          <p className="label">Learning Progress</p>
          <h3>Trailhead Ranger</h3>
        </div>
        <div className="trailhead-grid">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="trail-stat"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <stat.icon size={20} className="stat-icon" />
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
        <a
          href="https://trailblazer.me/id/sarthaksaxena2004"
          target="_blank"
          rel="noopener noreferrer"
          className="trailhead-link"
        >
          View Live Profile →
        </a>
      </motion.div>
    </section>
  );
}