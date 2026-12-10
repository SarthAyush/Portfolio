import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Calendar, Clock, ArrowUpRight, X } from "lucide-react";
import "./styles/FieldNotes.css";

const posts = [
  {
    id: "agentforce-rag-patterns",
    title: "Architecting RAG Workflows in Salesforce Data Cloud with Agentforce",
    date: "Feb 18, 2026",
    readTime: "6 min read",
    category: "Architecture",
    summary: "How we structured vector embeddings and grounding prompts to ensure Agentforce agents deliver hallucination-free retail responses.",
    content: `
      <h2>The Challenge of Grounding LLMs in Enterprise Data</h2>
      <p>When deploying autonomous agents like Agentforce in retail environments, accuracy isn't optional — it's foundational. If an agent hallucinates store inventory or pricing rules, customers and store managers lose trust instantly.</p>

      <h2>Leveraging Data Cloud as the Semantic Layer</h2>
      <p>Salesforce Data Cloud acts as the single source of truth by ingesting data from POS, CRM, and third-party systems. By establishing standardized DMOs (Data Model Objects) and setting up vector indices directly on unstructured product manuals and policy documents, we give agents reliable context.</p>

      <h2>Prompt Engineering & Guardrails</h2>
      <p>We implemented strict system prompts with grounded retrieval context blocks. If the vector search score falls below a set threshold, the agent gracefully falls back to human escalation rather than guessing.</p>
    `,
  },
  {
    id: "lwc-reactive-apex",
    title: "Optimizing LWC Performance with Wire Adapters and Imperative Apex",
    date: "Jan 12, 2026",
    readTime: "5 min read",
    category: "Development",
    summary: "A practical guide to minimizing server trips and managing component state efficiently in high-frequency retail applications.",
    content: `
      <h2>When to Wire vs. When to Imperatively Call</h2>
      <p>Lightning Web Components provide powerful reactive `@wire` adapters. However, for complex transactional flows like store expansion wizards, imperative Apex combined with Local Storage caching provides superior control over loading states and error boundaries.</p>

      <h2>Caching Strategies</h2>
      <p>By leveraging `lightning/platformCache` and memoizing static metadata queries, we cut average component load times by 45% during peak usage.</p>
    `,
  },
  {
    id: "mulesoft-data-cloud-sync",
    title: "Bridging Legacy ERPs with Salesforce Data Cloud via MuleSoft Anypoint",
    date: "Dec 04, 2025",
    readTime: "7 min read",
    category: "Integration",
    summary: "Patterns for streaming high-volume inventory updates from on-premise SAP systems into real-time Data Cloud data streams.",
    content: `
      <h2>Real-Time Ingestion Architecture</h2>
      <p>Batch syncs are no longer sufficient for modern omnichannel retail. We designed an event-driven integration pipeline using MuleSoft Anypoint MQ and Data Cloud Ingestion API connectors.</p>

      <h2>Handling Schema Drift</h2>
      <p>Enterprise data schemas evolve. Implementing transformation layers inside MuleSoft ensured upstream ERP changes never broke downstream Data Cloud harmonization rules.</p>
    `,
  },
];

export default function FieldNotes() {
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <section id="field-notes" className="field-notes-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="label">Technical Blog</p>
        <h2>Field Notes</h2>
      </motion.div>

      <div className="notes-grid">
        {posts.map((post, index) => (
          <motion.article
            key={post.id}
            className="note-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedPost(post)}
          >
            <div className="note-meta-top">
              <span className="note-category">{post.category}</span>
              <div className="note-details">
                <span className="note-date"><Calendar size={14} /> {post.date}</span>
                <span>•</span>
                <span className="note-read-time"><Clock size={14} /> {post.readTime}</span>
              </div>
            </div>
            <h3 className="note-title">{post.title}</h3>
            <p className="note-summary">{post.summary}</p>
            <div className="note-action">
              <span>Read article <ArrowUpRight size={16} /></span>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {selectedPost && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPost(null)}
          >
            <motion.div
              className="note-modal"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedPost(null)}
                aria-label="Close article"
              >
                <X size={24} />
              </button>

              <div className="note-modal-header">
                <span className="note-category">{selectedPost.category}</span>
                <h2>{selectedPost.title}</h2>
                <div className="note-modal-meta">
                  <span><Calendar size={14} /> {selectedPost.date}</span>
                  <span>•</span>
                  <span><Clock size={14} /> {selectedPost.readTime}</span>
                </div>
              </div>

              <div
                className="note-modal-body"
                dangerouslySetInnerHTML={{ __html: selectedPost.content }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}