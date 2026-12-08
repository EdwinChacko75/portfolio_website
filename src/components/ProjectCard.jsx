import React, { useState } from 'react';
import { FaGithub, FaLink } from 'react-icons/fa';

function ProjectCard({ project }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  // Enter or Space flips the card when the card itself has focus (not a link inside it).
  const handleKeyDown = event => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleFlip();
    }
  };

  // Links on the back are only reachable by Tab while the back is showing.
  const backLinkTabIndex = isFlipped ? 0 : -1;

  return (
    <div
      className={`card-container ${isFlipped ? 'is-flipped' : ''}`}
      onClick={handleFlip}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="group"
      aria-label={`${project.title}: press Enter to ${isFlipped ? 'show the image' : 'show the description'}`}
    >
      <div className="project-card">
        {/* Front of the card */}
        <div className="card-front">
          <img src={project.image} alt={project.title} className="project-image" id={project.title}/>
          <div className="card-content">
            <h5 className="card-title">{project.title}</h5>
            <div className="tech-stack">{project.tech}</div>

          </div>
        </div>
        {/* Back of the card */}
        <div className="card-back">
          <p className="card-description">{project.description}</p>
          <div className="project-links">
            {project.github_url && (
              <a href={project.github_url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="project-btn" tabIndex={backLinkTabIndex}>
                <FaGithub /> GitHub
              </a>
            )}
            {project.live_url && (
              <a href={project.live_url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="project-btn" tabIndex={backLinkTabIndex}>
                <FaLink /> {project.live_label || 'Live Demo'}
              </a>
            )}
            {project.coming_soon && (
              <span className="project-btn">
               Demo and Github Coming Soon!
              </span>
            )
            }

          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
