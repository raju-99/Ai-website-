import { Zap, ShieldCheck, Target, Cloud, Lock, Users } from 'lucide-react';

// WHY US — "Why work with us"
export const reasons = [
  {
    title: 'Faster Delivery',
    description:
      'Proven, reusable building blocks for RAG, agent workflows, document processing, evaluation and guardrails mean you start ahead.',
    tags: ['RAG', 'Agent workflows', 'Document processing', 'Evaluation', 'Guardrails'],
    icon: Zap,
  },
  {
    title: 'Production-Grade from Day One',
    description: 'Security, testing, monitoring and cost controls are built in, not added later.',
    tags: ['Security', 'Testing', 'Monitoring', 'Cost controls'],
    icon: ShieldCheck,
  },
  {
    title: 'Measured Outcomes',
    description:
      'Every project has agreed success metrics, such as hours saved, accuracy or cost per transaction.',
    tags: ['Hours saved', 'Accuracy', 'Cost per transaction'],
    icon: Target,
  },
  {
    title: 'Vendor-Neutral',
    description:
      'We choose the right model and cloud for your needs (OpenAI, Anthropic, Google, open-source, AWS, Azure or GCP) and avoid lock-in.',
    tags: ['No lock-in'],
    icon: Cloud,
  },
  {
    title: 'Your Data Stays Protected',
    description: 'Private deployment options, access controls and compliance-ready design.',
    tags: ['Private deployment', 'Access controls', 'Compliance-ready'],
    icon: Lock,
  },
  {
    title: 'Knowledge Transfer',
    description: 'Your team is trained to own and extend what we build.',
    tags: ['Own', 'Extend'],
    icon: Users,
  },
];

export const modelProviders = ['OpenAI', 'Anthropic', 'Google', 'Open-source'];
export const cloudProviders = ['AWS', 'Azure', 'GCP'];
