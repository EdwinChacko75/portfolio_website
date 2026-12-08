import macLogo from '../assets/mac_logo.jpg';
import pocketHealthLogo from '../assets/pockethealth_logo.jpg';
import utmistLogo from '../assets/utmist_logo.svg';
import uoftLogo from '../assets/uoft_logo.png';

// An entry renders `highlights` as a bullet list when present, otherwise `description` as a paragraph.
const experienceData = [
    {
        id: 1,
        date: "May 2025 - Present",
        company: "PocketHealth",
        title: "Software Engineer, AI/ML",
        highlights: [
            {
                lead: "Booking-safety model",
                text: "Built a 28-feature LightGBM classifier with a split-conformal accept threshold for automated referral booking. In a cross-fitted backtest on 2,000 faxed referrals it increased safe auto-booking by 16% with zero confirmed errors; now running in production shadow mode."
            },
            {
                lead: "LLM document pipelines",
                text: "Shipped document-level classification to production with 8% higher test-set accuracy than the per-page classifier, increased exam-to-service mapping accuracy by 11% on 2,000 reviewer-corrected cases, and built RAG systems with over 95% human-evaluated correctness."
            },
            {
                lead: "LLM evaluation",
                text: "Shipped a per-model scorecard for a multi-model extraction ensemble, then showed a proposed model swap was a tie on labelled fields (both at 90%) once unlabelled data stopped inflating the gap."
            },
            {
                lead: "Project lead",
                text: "Joined as a PEY intern and now lead five projects. Led a team migration to exam-level review and built the prefill that cut reviewer actions per added exam by 59% (replay on 56,000 exams)."
            },
            {
                lead: "Medical-imaging ML (2025)",
                text: "Designed a cross-attention organ classifier with 91% F1 that increased automated processing throughput by 30%, and improved imaging segmentation by pseudo-labeling 30,000+ additional samples, raising Dice score by 10%."
            }
        ],
        logo: pocketHealthLogo
    },
    {
        id: 2,
        date: "May 2024 - January 2025",
        company: "McMaster University - ChemAI Lab",
        title: "Machine Learning Researcher",
        highlights: [
            {
                lead: "Spectro",
                text: "Founded and led a multimodal model that predicts molecular structure from IR and NMR spectra; fine-tuned its ResNet-50 IR encoder and designed its LSTM decoder. It reached a 93% molecular fingerprint match rate on 1,000 held-out molecules."
            },
            {
                lead: "Publications",
                text: "Co-first author of the Spectro paper (AI4Mat Workshop, NeurIPS 2024). Second author of j-IR-vis (J. Chem. Phys., 2026), contributing to its methodology, software and validation. Second author of RetroMol (AI4Mat Workshop, NeurIPS 2026), for which I provided the compute hardware."
            },
            {
                lead: "Research direction",
                text: "Initiated the lab's research direction in representation learning for retrosynthesis."
            }
        ],
        logo: macLogo
    },
    {
        id: 3,
        date: "January 2025 - June 2025",
        company: "UTMIST - Flow To Learn",
        title: "Machine Learning Engineer",
        highlights: [
            {
                text: "Developed flow-matching models for neural-network weight generation, exploring robust initialization and few-shot performance under distribution shift."
            },
            {
                text: "Implemented LoRA-based weight generation and variational-autoencoder baselines for efficient model adaptation."
            }
        ],
        logo: utmistLogo
    },
    {
        id: 4,
        date: "September 2022 - May 2027",
        company: "University of Toronto",
        title: "BASc. in Engineering Science, Machine Intelligence Option",
        highlights: [
            {
                lead: "Thesis (in progress)",
                text: "Physics-informed neural networks for U-loop geothermal systems. On the 1D radial stepping-stone problem, a data-free PINN matches the exact analytical solution to within 0.72% at the borehole wall over a 96-year horizon."
            },
            {
                lead: "Capstone (ongoing)",
                text: "Lead development of SonoVision, a 4-person project that turns tracked 2D ultrasound into labelled 3D organ models; a 3D nnU-Net reached 90% Dice across 17 held-out kidneys."
            },
            {
                lead: "Coursework",
                text: "Artificial Intelligence, Machine Learning, Neural Networks and Deep Learning, Natural Language Computing, Computational Linguistics, Image Understanding, Matrix Algebra and Optimization, Decision Support Systems, and Distributed Systems."
            }
        ],
        logo: uoftLogo
    }
];

export default experienceData;
