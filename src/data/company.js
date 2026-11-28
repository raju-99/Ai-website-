import {
  Sparkles,
  Rocket,
  Brain,
  ShieldCheck,
  MessagesSquare,
  Network,
  AudioLines,
  Clapperboard,
  ScanEye,
} from 'lucide-react';

export const stats = [
  { value: 15, suffix: '+', label: 'years of product engineering' },
  { value: 4, suffix: '', label: 'phase delivery, from assessment to operations' },
  { value: 100, suffix: '%', label: 'vendor-neutral model and cloud choice' },
];

export const overview = {
  paragraphs: [
    'Ramesh AI Services helps organisations turn AI from experiments into production systems that deliver measurable business results. We add intelligence to the systems you already run, build new AI products from the ground up, and keep them accurate, secure and cost-efficient after launch.',
    'Our team brings 15+ years of product engineering across mobile, media/OTT and enterprise platforms, combined with hands-on delivery of agentic AI, RAG and LLM systems. Every engagement starts from a business outcome you can measure, not from a technology.',
  ],
  engineeringDomains: ['Mobile', 'Media / OTT', 'Enterprise platforms'],
  aiDelivery: ['Agentic AI', 'RAG', 'LLM systems'],
};

// "What we build" — the kinds of systems we deliver, each grounded in the PDF's services
export const whatWeBuild = [
  {
    title: 'Enterprise AI applications',
    description:
      'Knowledge assistants, in-app copilots and plain-English access to your data, built into the CRM, ERP, HRMS and products your teams already use.',
    to: '/services',
    icon: MessagesSquare,
  },
  {
    title: 'Agentic AI and automation',
    description:
      'Multi-agent systems and intelligent workflow automation for processes such as claims, onboarding and procurement, with human approval where it matters.',
    to: '/solutions',
    icon: Network,
  },
  {
    title: 'AI agents and voice AI',
    description:
      'Customer support AI and voice agents that handle sales, support and appointment calls around the clock, with ticket routing and call summaries.',
    to: '/solutions',
    icon: AudioLines,
  },
  {
    title: 'Generative AI and document intelligence',
    description:
      'Faster production of video, images, dubbing and subtitles, plus automatic extraction and validation from invoices, contracts, claims and forms.',
    to: '/solutions',
    icon: Clapperboard,
  },
  {
    title: 'Machine learning and computer vision',
    description:
      'Predictive models for churn, fraud, demand and equipment failure, and vision systems for quality inspection, safety monitoring and shelf analytics.',
    to: '/solutions',
    icon: ScanEye,
  },
  {
    title: 'Custom and private AI models',
    description:
      'Fine-tuned LLMs and compact open-source models, hosted in your own cloud or on-premise when off-the-shelf models fall short.',
    to: '/custom-models',
    icon: Brain,
  },
];

// The four service categories ("What we do")
export const pillars = [
  {
    number: '01',
    key: 'enhance',
    title: 'Make existing systems smarter',
    short: 'Enhance existing systems',
    description:
      'Add AI to the applications, data and workflows you already own, without a disruptive rebuild.',
    tags: ['Copilots', 'Knowledge assistants', 'Document AI', 'Intelligent automation'],
    to: '/services',
    icon: Sparkles,
    accent: 'from-green-700 to-green-500',
  },
  {
    number: '02',
    key: 'build',
    title: 'Build your solutions in AI',
    short: 'Build your solutions in AI',
    description: 'Design and build new AI products end to end, from proof of concept to production.',
    tags: ['Agents', 'Voice AI', 'Recommendations', 'Generative media', 'Vision'],
    to: '/solutions',
    icon: Rocket,
    accent: 'from-green-500 to-green-700',
  },
  {
    number: '03',
    key: 'models',
    title: 'Custom AI model building',
    short: 'Custom model building',
    description:
      'Train and fine-tune models on your data when off-the-shelf models are not accurate, private or affordable enough.',
    tags: ['Fine-tuned LLMs', 'Private models', 'ML', 'Deep learning'],
    to: '/custom-models',
    icon: Brain,
    accent: 'from-green-500 to-green-500',
  },
  {
    number: '04',
    key: 'operate',
    title: 'Keep AI reliable, safe and affordable',
    short: 'Run, govern and enable',
    description:
      'Operations, governance, cost control, data readiness and team enablement after launch.',
    tags: ['LLMOps', 'Guardrails', 'Cost optimisation', 'Team training'],
    to: '/operations',
    icon: ShieldCheck,
    accent: 'from-green-500 to-emerald-400',
  },
];
