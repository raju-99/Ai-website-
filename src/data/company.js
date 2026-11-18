import { Sparkles, Rocket, Brain, ShieldCheck } from 'lucide-react';

export const stats = [
  { value: 15, suffix: '+', label: 'years of product engineering' },
  { value: 10, suffix: '', label: 'industries with ready solution patterns' },
  { value: 4, suffix: '', label: 'phase delivery, from assessment to operations' },
  { value: 100, suffix: '%', label: 'vendor-neutral model and cloud choice' },
];

export const overview = {
  heading: 'AI that delivers measurable business results',
  paragraphs: [
    'Ramesh AI Services helps organisations turn AI from experiments into production systems that deliver measurable business results. We add intelligence to the systems you already run, build new AI products from the ground up, and keep them accurate, secure and cost-efficient after launch.',
    'Our team brings 15+ years of product engineering across mobile, media/OTT and enterprise platforms, combined with hands-on delivery of agentic AI, RAG and LLM systems. Every engagement starts from a business outcome you can measure, not from a technology.',
  ],
  engineeringDomains: ['Mobile', 'Media / OTT', 'Enterprise platforms'],
  aiDelivery: ['Agentic AI', 'RAG', 'LLM systems'],
};

// The four service categories ("What we do")
export const pillars = [
  {
    number: '01',
    key: 'enhance',
    title: 'Make existing systems smarter',
    short: 'Enhance existing systems',
    description:
      'Add AI to the applications, data and workflows you already own, without a disruptive rebuild.',
    teaser: 'Copilots, knowledge assistants, document AI and intelligent automation',
    tags: ['Copilots', 'Knowledge assistants', 'Document AI', 'Intelligent automation'],
    to: '/services',
    icon: Sparkles,
    accent: 'from-electric to-cyan',
  },
  {
    number: '02',
    key: 'build',
    title: 'Build new AI solutions',
    short: 'Build new AI solutions',
    description: 'Design and build new AI products end to end, from proof of concept to production.',
    teaser: 'Agents, voice AI, recommendations, generative media, vision',
    tags: ['Agents', 'Voice AI', 'Recommendations', 'Generative media', 'Vision'],
    to: '/solutions',
    icon: Rocket,
    accent: 'from-violet to-electric',
  },
  {
    number: '03',
    key: 'models',
    title: 'Custom AI model building',
    short: 'Custom model building',
    description:
      'Train and fine-tune models on your data when off-the-shelf models are not accurate, private or affordable enough.',
    teaser: 'Fine-tuned LLMs, private models, ML and deep learning',
    tags: ['Fine-tuned LLMs', 'Private models', 'ML', 'Deep learning'],
    to: '/custom-models',
    icon: Brain,
    accent: 'from-fuchsia-500 to-violet',
  },
  {
    number: '04',
    key: 'operate',
    title: 'Keep AI reliable, safe and affordable',
    short: 'Run, govern and enable',
    description:
      'Operations, governance, cost control, data readiness and team enablement after launch.',
    teaser: 'LLMOps, guardrails, cost optimisation and team training',
    tags: ['LLMOps', 'Guardrails', 'Cost optimisation', 'Team training'],
    to: '/operations',
    icon: ShieldCheck,
    accent: 'from-cyan to-emerald-400',
  },
];
