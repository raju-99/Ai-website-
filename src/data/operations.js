import { Gauge, ShieldCheck, Coins, Database, Plug, GraduationCap } from 'lucide-react';

// 04 · OPERATE — "Keep AI reliable, safe and affordable"
export const operations = [
  {
    title: 'AI Operations (LLMOps)',
    description:
      'Monitoring, tracing, automated evaluation and regression testing for every release.',
    capabilities: ['Monitoring', 'Tracing', 'Automated evaluation', 'Regression testing'],
    icon: Gauge,
  },
  {
    title: 'Governance and Responsible AI',
    description:
      'Guardrails, PII masking, audit trails and AI usage policies aligned to your compliance needs.',
    capabilities: ['Guardrails', 'PII masking', 'Audit trails', 'AI usage policies'],
    icon: ShieldCheck,
  },
  {
    title: 'Cost Optimisation',
    description:
      'Model routing, caching and right-sized or fine-tuned models to reduce running costs.',
    capabilities: ['Model routing', 'Caching', 'Right-sized models', 'Fine-tuned models'],
    icon: Coins,
  },
  {
    title: 'Data Readiness',
    description: 'Data pipelines, vector databases and quality checks so AI works on trusted data.',
    capabilities: ['Data pipelines', 'Vector databases', 'Quality checks'],
    icon: Database,
  },
  {
    title: 'Enterprise Integration (MCP)',
    description: 'Secure connectors that let AI agents work with your internal systems.',
    capabilities: ['Secure connectors', 'AI agents', 'Internal systems'],
    icon: Plug,
  },
  {
    title: 'AI Training and Enablement',
    description: 'Role-based programmes for leaders, product owners and engineering teams.',
    capabilities: ['Leaders', 'Product owners', 'Engineering teams'],
    icon: GraduationCap,
  },
];
