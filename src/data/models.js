import {
  Wand2,
  Lock,
  TrendingUp,
  Brain,
  ScanEye,
  Target,
  Search,
  Cpu,
} from 'lucide-react';

// 03 · MODELS — "Custom AI model building"
export const modelServices = [
  {
    title: 'LLM Fine-Tuning',
    deliver: 'Language models adapted to your terminology, tone and tasks.',
    techniques: ['LoRA', 'QLoRA', 'Instruction tuning'],
    icon: Wand2,
  },
  {
    title: 'Small and Private Models',
    deliver: 'Compact open-source models hosted in your own cloud or on-premise.',
    techniques: ['Llama', 'Mistral', 'Qwen', 'Gemma'],
    icon: Lock,
  },
  {
    title: 'Machine Learning Models',
    deliver: 'Classification, regression, forecasting and anomaly detection on your structured data.',
    techniques: ['Classification', 'Regression', 'Forecasting', 'Anomaly detection'],
    icon: TrendingUp,
  },
  {
    title: 'Deep Learning Models',
    deliver: 'Custom neural networks for vision, speech, text and time-series problems.',
    techniques: ['Vision', 'Speech', 'Text', 'Time-series'],
    icon: Brain,
  },
  {
    title: 'Computer Vision Models',
    deliver: 'Object detection, segmentation and defect recognition trained on your images and video.',
    techniques: ['Object detection', 'Segmentation', 'Defect recognition'],
    icon: ScanEye,
  },
  {
    title: 'Recommendation Models',
    deliver: 'Ranking and personalisation models trained on your user behaviour.',
    techniques: ['Ranking', 'Personalisation'],
    icon: Target,
  },
  {
    title: 'Embedding and Search Models',
    deliver: 'Domain-tuned embeddings and re-rankers that make search and RAG more accurate.',
    techniques: ['Domain-tuned embeddings', 'Re-rankers', 'Search', 'RAG'],
    icon: Search,
  },
  {
    title: 'Model Optimisation and Deployment',
    deliver: 'Distillation, quantisation and serving on GPU, CPU, edge or mobile devices.',
    techniques: ['Distillation', 'Quantisation', 'GPU', 'CPU', 'Edge', 'Mobile'],
    icon: Cpu,
  },
];

export const openModels = ['Llama', 'Mistral', 'Qwen', 'Gemma'];
export const deploymentTargets = ['GPU', 'CPU', 'Edge', 'Mobile'];

export const lifecycle = [
  { title: 'Data Preparation & Labelling', short: 'Data prep & labelling' },
  { title: 'Training', short: 'Training' },
  { title: 'Benchmark Evaluation', short: 'Benchmark evaluation' },
  { title: 'Bias & Safety Testing', short: 'Bias & safety testing' },
  { title: 'Deployment (MLOps)', short: 'Deployment (MLOps)' },
  { title: 'Drift Monitoring & Retraining', short: 'Drift monitoring & retraining' },
];
