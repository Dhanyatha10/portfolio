import { profile } from "../data/content";

function Hero() {
  return (
    <section id="top" className="hero">
      <img className="hero__photo" src="/profile.jpg" alt={profile.name} />
      <p className="hero__eyebrow">Hi, I'm</p>
      <h1 className="hero__name">{profile.name}</h1>
      <h2 className="hero__title">{profile.title}</h2>
      <p className="hero__summary">{profile.summary}</p>
      <div className="hero__actions">
        <a className="button button--primary" href="#projects">
          View Projects
        </a>
        <a className="button button--ghost" href="#contact">
          Get in Touch
        </a>
      </div>
    </section>
  );
}

export default Hero;
