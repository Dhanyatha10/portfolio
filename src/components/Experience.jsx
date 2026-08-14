import { experience } from "../data/content";

function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="section__heading">Experience</h2>
      <div className="timeline">
        {experience.map((job) => (
          <div key={`${job.company}-${job.period}`} className="timeline-item">
            <div className="timeline-item__header">
              <div>
                <h3>{job.role}</h3>
                <p className="timeline-item__company">
                  {job.company} · {job.location}
                </p>
              </div>
              <p className="timeline-item__period">{job.period}</p>
            </div>
            <p className="timeline-item__highlight">{job.highlight}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
