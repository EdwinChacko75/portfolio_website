import React from 'react';
import {
  SiAmazonaws,
  SiCplusplus,
  SiDatabricks,
  SiDbt,
  SiDocker,
  SiMicrosoftazure,
  SiNvidia,
  SiOnnx,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiTemporal,
  SiTensorflow,
  SiTerraform,
} from 'react-icons/si';
import usePointerGlow from '../hooks/usePointerGlow';
import AgentNote from './AgentNote';

const coreSkills = [
  { name: 'Python', Icon: SiPython },
  { name: 'PyTorch', Icon: SiPytorch },
  { name: 'TensorFlow', Icon: SiTensorflow },
  { name: 'SQL', Icon: SiPostgresql },
  { name: 'AWS', Icon: SiAmazonaws },
  { name: 'Databricks', Icon: SiDatabricks },
  { name: 'Azure', Icon: SiMicrosoftazure },
  { name: 'dbt', Icon: SiDbt },
  { name: 'Terraform', Icon: SiTerraform },
  { name: 'Temporal', Icon: SiTemporal },
  { name: 'ONNX', Icon: SiOnnx },
  { name: 'Docker', Icon: SiDocker },
  { name: 'C++', Icon: SiCplusplus },
  { name: 'CUDA', Icon: SiNvidia },
];

const focusAreas = [
  'Document AI',
  'LLM extraction',
  'LLM evaluation',
  'RAG',
  'Conformal prediction',
  'Medical imaging',
  'Multimodal ML',
  'Scientific ML',
  'Representation learning',
  'Physics-informed ML',
  'RLHF',
];

const tools = [
  'LightGBM',
  'nnU-Net',
  'MONAI',
  'Hugging Face',
  'AWS Textract',
  'Amazon Bedrock',
  'Hydra',
  'PyTorch Lightning',
];

function AboutSection() {
  // A small plasma orb follows the pointer around the pill rows and lights up the pills it touches.
  const skillsZoneRef = usePointerGlow('.focus-area-pill', '.plasma-blob');

  return (
    <section id="about" className="container mt-5">
      <h3 className="centered-heading scroll-fade">Technical Skills</h3>
      <div className="tech-skills scroll-fade" aria-label="Technical skills">
        {coreSkills.map(({ name, Icon }) => (
          <div className="tech-item" key={name} data-tooltip={name} aria-label={name} title={name}>
            <Icon className="tech-icon" aria-hidden="true" />
          </div>
        ))}
      </div>
      <div className="skills-zone" ref={skillsZoneRef}>
        <span className="plasma" aria-hidden="true">
          <span className="plasma-blob" />
          <span className="plasma-blob" />
          <span className="plasma-blob" />
          <span className="plasma-blob" />
        </span>
        <div className="focus-area-list scroll-fade">
          {focusAreas.map(area => (
            <span className="focus-area-pill" key={area}>{area}</span>
          ))}
        </div>
        <div className="focus-area-list focus-area-list--tools scroll-fade" aria-label="Tools">
          {tools.map(tool => (
            <span className="focus-area-pill" key={tool}>{tool}</span>
          ))}
        </div>
      </div>

      <h3 className="publications-heading scroll-fade">Publications</h3>
      <div className="row mb-4 scroll-fade">
        <div className="col-md-12">
          <div className="publications-list">
            <p>
              <strong>[1] Chacko*</strong>, Sondhi*, et al. "Spectro: A Multi-modal Approach for Molecule
              Elucidation Using IR and NMR Data." AI4Mat Workshop, NeurIPS 2024. (*equal contribution)
              {' '}<a href="https://doi.org/10.26434/chemrxiv-2024-37v2j" target="_blank" rel="noopener noreferrer">DOI</a>
            </p>
            <p>
              <strong>[2]</strong> Sondhi, <strong>Chacko</strong>, Vargas-Hernández. "j-IR-vis: Vision model for
              infrared spectroscopy embeddings." <em>The Journal of Chemical Physics</em> 165(9), 094121 (2026).
              {' '}<a href="https://doi.org/10.1063/5.0316092" target="_blank" rel="noopener noreferrer">DOI</a>
            </p>
            <p>
              <strong>[3]</strong> Sondhi, <strong>Chacko</strong>, Vargas-Hernández. "RetroMol: Knowledge Distillation
              of Energy-Based Retrosynthesis Models." AI4Mat Workshop, NeurIPS 2026 (accepted). ChemRxiv preprint, October 2026.
              {' '}<a href="https://doi.org/10.26434/chemrxiv.15010571/v1" target="_blank" rel="noopener noreferrer">DOI</a>
            </p>
          </div>
        </div>
      </div>

      <AgentNote />
    </section>
  );
}

export default AboutSection;
