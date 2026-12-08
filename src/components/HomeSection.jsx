import React from 'react';
import faceImage from '../assets/headshot.png'; // Import your face image
// Resume is commented out until I'm comfortable putting my resume out.
// To restore it: uncomment this import, add FaScroll back to the react-icons/fa
// import below, and uncomment the Resume link in the social links.
// import resumepdf from '../assets/edwin_chacko_ml.pdf';
import { FaGithub, FaLinkedin, FaAt } from 'react-icons/fa'; // Import icons
import { SiAmazonaws, SiDatabricks, SiDbt, SiMicrosoftazure, SiPostgresql, SiTerraform } from 'react-icons/si';
import torchLogo from '../assets/torch.png'; 
import tfLogo from '../assets/tf.png'; 
import pythonLogo from '../assets/python.png'; 




function HomeSection() {
  return (
    <section id="home" className="container mt-5">
      <div className="row align-items-center">
        <div className="col-md-6 text-center scroll-fade">
          
          <div className="solar-system">
            <img src={faceImage} alt="Edwin Chacko" className="profile-image" />
            {/* The orbit shows the first nine skills from the Technical Skills grid. */}
            <SiPostgresql aria-label="SQL" className="orbit-logo orbit-2" style={{ color: '#4169E1' }} />
            <SiDbt aria-label="dbt" className="orbit-logo orbit-3" style={{ color: '#FF694B' }} />
            <SiMicrosoftazure aria-label="Azure" className="orbit-logo orbit-5" style={{ color: '#0078D4' }} />
            <img src={tfLogo} alt="tensorflow" className="orbit-logo orbit-6" />
            <SiTerraform aria-label="Terraform" className="orbit-logo orbit-7" style={{ color: '#844FBA' }} />
            <img src={torchLogo} alt="pytorch" className="orbit-logo orbit-8" />
            <img src={pythonLogo} alt="python" className="orbit-logo orbit-10" />
            <SiAmazonaws aria-label="AWS" className="orbit-logo orbit-12" style={{ color: '#FF9900' }} />
            <SiDatabricks aria-label="Databricks" className="orbit-logo orbit-13" style={{ color: '#FF3621' }} />


            {/* Add more logos in orbits */}
          </div>
          
        </div>
        <div className="col-md-6 scroll-fade">
        <h1><span className="typing-animation">Hi, I'm Edwin Chacko.</span></h1>
          <p className='bio-text'>
          I build and evaluate production ML systems: document AI for medical-imaging
          referrals at PocketHealth. Alongside work, I'm writing a thesis on physics-informed
          neural networks for geothermal systems and building SonoVision, which turns 2D
          ultrasound into labelled 3D organ models. Previously, I published scientific-ML
          research at McMaster's ChemAI Lab.
          </p>
          <div className="button-and-icons">
            <div className="social-links">
              <a href="https://github.com/EdwinChacko75" className="social-link" data-tooltip="Github" target="_blank" rel="noopener noreferrer"><FaGithub /><span>Github</span></a>
              <a href="https://www.linkedin.com/in/edwin-chacko/" className="social-link" data-tooltip="LinkedIn" target="_blank" rel="noopener noreferrer"><FaLinkedin /><span>LinkedIn</span></a>
              <a href="mailto:edwin.chacko@mail.utoronto.ca" className="social-link" data-tooltip="edwin.chacko@mail.utoronto.ca"><FaAt /><span>Contact</span></a>
              {/* Resume button commented out until I'm comfortable putting my resume out. */}
              {/* <a href={resumepdf} className="social-link" data-tooltip="Resume" target="_blank" rel="noopener noreferrer"><FaScroll /><span>Resume</span></a> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeSection;
