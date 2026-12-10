import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import "./styles/Testimonials.css";

const testimonials = [
  {
    id: "mentor",
    quote: "Sarthak consistently demonstrates exceptional technical rigor in Salesforce development. His ability to architect clean Apex code and integrate complex Data Cloud streams sets a high standard for the entire team.",
    author: "Engineering Lead",
    company: "Astrea IT Services",
    relation: "Direct Manager",
  },
  {
    id: "hackathon-judge",
    quote: "The Retail Store Expansion agent presented at World Tour Mumbai was one of the most cohesive end-to-end applications in the hackathon. Flawless execution across Data Cloud, Agentforce, and UI.",
    author: "Salesforce World Tour Judge",
    company: "Hackathon Finals",
    relation: "Panelist",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="label">Endorsements</p>
        <h2>Testimonials</h2>
      </motion.div>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <motion.article
            key={item.id}
            className="testimonial-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
          >
            <div className="testimonial-quote-icon">
              <Quote size={28} />
            </div>
            <p className="testimonial-text">"{item.quote}"</p>
            <div className="testimonial-author">
              <span className="author-name">{item.author}</span>
              <span className="author-company">{item.company}</span>
              <span className="author-relation">{item.relation}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}