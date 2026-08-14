import { profile, skills, education } from "../data/content";

function About() {
  return (
    <section id="about" className="section">
      <h2 className="section__heading">About</h2>
      <div className="about__intro">
        {profile.aboutIntro.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
      <div className="about__grid">
        <div className="about__skills">
          {skills.map((group) => (
            <div key={group.category} className="skill-group">
              <h3>{group.category}</h3>
              <ul className="tag-list">
                {group.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="about__education">
          <h3>Education</h3>
          {education.map((edu) => (
            <div key={edu.degree} className="education-item">
              <p className="education-item__degree">{edu.degree}</p>
              <p className="education-item__school">{edu.school}</p>
              <p className="education-item__period">{edu.period}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
