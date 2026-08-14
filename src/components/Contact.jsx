import { profile } from "../data/content";

function Contact() {
  return (
    <section id="contact" className="section section--contact">
      <h2 className="section__heading">Get in Touch</h2>
      <p>Open to opportunities and collaborations in AI/ML and software engineering.</p>
      <div className="contact-links">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="/resume.pdf" target="_blank" rel="noreferrer">
          Resume
        </a>
      </div>
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
      </footer>
    </section>
  );
}

export default Contact;
