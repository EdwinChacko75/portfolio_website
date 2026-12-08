import React from 'react';
import experienceData from '../data/experiencedata.js'; // Adjusted import path

function ExperienceSection() {
  return (
    <section id="experience" className="container mt-5">
      <h2 className='timeline-section-title scroll-fade'>Experience Timeline</h2>
      <div className="timeline">
        {experienceData.map(item => (
          <div key={item.id} className="timeline-item scroll-fade">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-title">{item.title}</div>
              {/* <h3>{item.title}</h3> */}
              <div className = "timeline-company">{item.company}</div>
              {/* <h4>{item.company}</h4> */}
              {item.highlights ? (
                <ul className="timeline-highlights">
                  {item.highlights.map(highlight => (
                    <li key={highlight.text}>
                      {highlight.lead && <strong>{highlight.lead}. </strong>}
                      {highlight.text}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className = "timeline-description">{item.description}</div>
              )}
            </div>
            {item.logo && (
              <div className="timeline-logo">
                <img src={item.logo} alt={`${item.company} logo`} />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;
