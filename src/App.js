import { useEffect, useRef, useState } from "react";
import Masthead from "./components/Masthead";
import Certifications from "./components/Certifications";
import CaseStudy from "./components/CaseStudy";
import TrailheadWidget from "./components/TrailheadWidget";
import FieldNotes from "./components/FieldNotes";
import Speaking from "./components/Speaking";
import Testimonials from "./components/Testimonials";
import Skills from "./components/Skills";
import "./App.css";
import "./Newspaper.css";
import "./styles/Certifications.css";
import "./styles/CaseStudy.css";
import "./styles/Trailhead.css";
import "./styles/FieldNotes.css";
import "./styles/Speaking.css";
import "./styles/Testimonials.css";
import "./styles/Skills.css";

const photos = [
  ["arena.webp", "Inside the Mumbai venue"],
  ["at-stage.webp", "Presenting our retail expansion solution"],
  ["with-trophy.webp", "Hackathon finalist moment"],
  ["community-session.webp", "Speaking at a Trailblazer community session"],
];
const roles = [
  ["Jan 2026 – present", "Salesforce Developer", "Astrea IT Services", "Building Apex and Lightning Web Components, connecting external services through REST APIs, and training students in Salesforce development."],
  ["Jul – Dec 2025", "Salesforce Developer Trainee", "Astrea IT Services", "Built automations with Flows and Apex and worked with Salesforce security, integrations, and deployment workflows."],
  ["Jun – Aug 2024", "SQL Summer Intern", "Celebal Technologies", "Optimized SQL queries and database structures for faster data retrieval and analysis."],
];
const tools = [
  ["Salesforce", "Apex, LWC, Flows, Agentforce, Data Cloud, REST APIs, B2C Commerce, Lightning App Builder"],
  ["Programming", "Java, JavaScript, Python, SQL, data structures and algorithms"],
  ["Engineering", "Git, VS Code, data modeling, database optimization, automation"],
];
const email = "sarthak@astreait.com";
const trail = "https://trailblazer.me/id/sarthaksaxena2004";
const resume = "/Sarthak_Saxena_Resume_A.pdf";

function Gallery() {
  const dialog = useRef(null);
  const [photo, setPhoto] = useState(photos[0]);
  return <section id="gallery">
    <h2>Dispatches from the field</h2>
    <div className="photos">{photos.map(item => <button key={item[0]} onClick={() => {
      setPhoto(item);
      dialog.current.showModal();
    }}><img loading="lazy" src={"/images/" + item[0]} alt="" /><span>{item[1]} ↗</span></button>)}</div>
    <dialog ref={dialog} aria-label={photo[1]} onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
      <img src={"/images/" + photo[0]} alt={photo[1]} />
      <div>{photo[1]} <button onClick={() => dialog.current.close()}>Close ×</button></div>
    </dialog>
  </section>;
}

function Contact() {
  function compose(e) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const subject = "Portfolio enquiry from " + fields.get("name");
    const body = fields.get("message") + "\n\n" + fields.get("name") + "\n" + fields.get("email");
    window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  return <footer id="contact"><div className="wrap contact-grid">
    <div><h2>Get in touch<i>.</i></h2><a href={"mailto:" + email}>{email}</a><br/><a href="tel:+918687926699">+91 86879 26699</a>
      <p><a href="https://linkedin.com/in/sarthak-saxena-dev">LinkedIn ↗</a> · <a href={trail}>Trailhead ↗</a></p>
    </div>
    <form onSubmit={compose}><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label><label>Message<textarea name="message" rows="3" required /></label><button className="action">Open email draft ↗</button></form>
  </div><div className="wrap signoff"><span>Sarthak Saxena</span><a href="#home">Back to top ↑</a></div></footer>;
}

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem("newspaper_theme") === "dark");
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("newspaper_theme", dark ? "dark" : "light");
  }, [dark]);
  return <><a className="skip" href="#main">Skip to content</a><header id="home" className="wrap">
    <Masthead />
    <nav aria-label="Portfolio"><a href="#projects">Work</a><a href="#about">Profile</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></nav>
    <button className="theme" aria-label="Dark theme" aria-pressed={dark} onClick={() => setDark(!dark)}>{dark ? "☀" : "◐"}</button>
  </header><main id="main" className="wrap">
    <section className="hero"><div><p className="label">Salesforce developer · Noida, India</p><h1>Sarthak<br/><em>Saxena</em><i>.</i></h1>
      <p className="lede">I build Salesforce applications that bring retail data, AI agents, and business workflows together.</p>
      <div className="actions"><a className="action" href="#projects">Explore my work ↓</a><a href={resume} download>Download résumé ↗</a></div></div>
      <figure className="hero-photo"><img src="/images/headshot.webp" alt="Sarthak Saxena" /><figcaption>Sarthak Saxena · Salesforce Developer, Astrea IT Services</figcaption></figure>
    </section>
    <section id="projects"><h2>The project desk</h2><article className="feature"><img src="/images/at-stage.webp" alt="Presenting at the Agentforce World Tour in Mumbai" loading="lazy" /><div>
      <p className="label">Agentforce Hackathon finalist</p><h3>Retail store expansion</h3><p>Our team brought retail data together in Data Cloud and used Agentforce to automate steps in planning a new store. We presented the solution at the World Tour finals in Mumbai.</p><a href="#gallery">View event photos ↓</a></div></article></section>
    <section id="about" className="spread"><div><img className="profile-photo" src="/images/headshot.webp" alt="Sarthak Saxena" loading="lazy" /><h2>Profile</h2></div><div><p className="intro">At Astrea IT Services, I turn business processes into Salesforce apps, integrations, and automations.</p>
      <p>I hold three Salesforce certifications: Agentforce Specialist, Platform App Builder, and Platform Developer I. I’m a five-time Trailhead Ranger and earned my B.Tech in Computer Science and Engineering in 2025.</p><a href={trail}>Trailblazer profile ↗</a></div></section>
    <section id="experience" className="spread"><h2>Experience</h2><div>{roles.map(([date, role, company, summary]) => <article className="entry" key={role}><p className="label">{date}</p><h3>{role}</h3><strong>{company}</strong><p>{summary}</p></article>)}</div></section>
    <Skills />
    <Certifications />
    <TrailheadWidget />
    <CaseStudy />
    <FieldNotes />
    <Speaking />
    <Testimonials />
    <Gallery /></main><Contact /></>;
}
