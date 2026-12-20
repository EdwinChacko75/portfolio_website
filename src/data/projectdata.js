import spectroImage from '../assets/main_diagram_md.png';
import flowToLearnImage from '../assets/flow_to_learn.gif';
import reasonixImage from '../assets/reasonix_pipeline.png';
import sonovisionImage from '../assets/sonovision_pipeline.svg';
import pinnImage from '../assets/pinn_borehole.svg';

const projectData = [
    {
        id: 1,
        title: "SonoVision",
        description: "Lead development on a 4-person project, begun as a capstone and still ongoing, that turns tracked 2D ultrasound into labelled 3D organ models for medical education. Directed a benchmark of five 3D reconstruction methods under a locked held-out protocol, and the move to a 3D nnU-Net that increased kidney segmentation Dice by 16% on the 8-kidney test split (90% Dice across all 17 held-out kidneys).",
        image: sonovisionImage,
        tech: "PyTorch, nnU-Net, MONAI, Gaussian Splatting, Hydra, AWS",
        github_url: "https://github.com/EdwinChacko75/sonovision",
        live_url: "https://github.com/EdwinChacko75/sonovision/blob/main/docs/final_report.pdf",
        live_label: "Report"
    },
    {
        id: 2,
        title: "Reasonix",
        description: "Designed a CoT, SFT, and PPO-based RLHF pipeline for improving reasoning in small base LLMs. Full-parameter chain-of-thought fine-tuning increased LLaMA-3.2-3B GSM8K accuracy by 218%, with RLHF experiments exploring reward-model feedback under compute constraints.",
        image: reasonixImage,
        tech: "LLMs, RLHF, PPO, LoRA, Chain-of-Thought",
        github_url: "https://github.com/EdwinChacko75/reasonix",
        live_url: "https://github.com/EdwinChacko75/reasonix/blob/main/assets/reasonix_report.pdf",
        live_label: "Report"
    },
    {
        id: 3,
        title: "Flow To Learn",
        description: "Built flow-matching methods for neural network weight generation through UTMIST, with a focus on few-shot learning, robust initialization, and out-of-distribution adaptation. Implemented LoRA-based weight generation and VAE baselines.",
        image: flowToLearnImage,
        tech: "Flow Matching, PyTorch, LoRA, VAEs, Few-Shot ML",
    },
    {
        id: 4,
        title: "Geothermal PINNs",
        description: "Undergraduate thesis, in progress: physics-informed neural networks for ground temperature around geothermal boreholes. On the 1D radial problem, a data-free PINN matched the exact analytical solution to within 0.092 K (0.72%) at the borehole wall over a 96-year horizon, after 3.6 minutes of training on one consumer GPU. Also showed training loss was an unreliable accuracy signal, with held-out residuals up to 21× the reported loss.",
        image: pinnImage,
        tech: "PyTorch, PINNs, SciPy, NumPy, Hydra",
    },
    {
        id: 5,
        title: "Spectro",
        description: "Founded and led a multimodal model that predicts molecular structure from IR, ¹H NMR and ¹³C NMR data, as co-first author. It pairs a ResNet-50 IR encoder and LLM2Vec NMR embeddings with an LSTM decoder that generates SELFIES strings, and reached a 93% molecular fingerprint match rate on 1,000 held-out molecules.",
        image: spectroImage,
        tech: "PyTorch, TensorFlow, ResNet-50, LLM2Vec, LSTM, SELFIES",
        github_url: "https://github.com/ChemAI-Lab/spectro",
        live_url: "https://doi.org/10.26434/chemrxiv-2024-37v2j",
        live_label: "Paper"
    },
];

export default projectData;
