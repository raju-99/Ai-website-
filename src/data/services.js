import {
  BookOpen,
  MessagesSquare,
  FileSearch,
  Workflow,
  DatabaseZap,
  Headset,
  Code,
  Activity,
} from 'lucide-react';

// 01 · ENHANCE — "Make your existing systems smarter"
// `highlights` only restate items named in the PDF description.
export const services = [
  {
    slug: 'knowledge-assistants',
    title: 'Knowledge Assistants',
    description:
      'Secure chat over your documents, wikis, tickets and SOPs, with answers cited to the source.',
    value: 'Answers your teams can trust, because every response points back to its source.',
    highlights: ['Documents', 'Wikis', 'Tickets', 'SOPs', 'Cited answers'],
    icon: BookOpen,
  },
  {
    slug: 'in-app-copilots',
    title: 'In-App Copilots',
    description: 'An AI assistant inside your CRM, ERP, HRMS or customer-facing product.',
    value: 'AI help where people already work, instead of in yet another tool.',
    highlights: ['CRM', 'ERP', 'HRMS', 'Customer-facing products'],
    icon: MessagesSquare,
  },
  {
    slug: 'document-intelligence',
    title: 'Document Intelligence',
    description:
      'Automatic extraction and validation from invoices, contracts, KYC files, claims and forms.',
    value: 'Paperwork turned into validated, structured data automatically.',
    highlights: ['Invoices', 'Contracts', 'KYC files', 'Claims', 'Forms'],
    icon: FileSearch,
  },
  {
    slug: 'intelligent-workflow-automation',
    title: 'Intelligent Workflow Automation',
    description:
      'AI agents that handle decisions rule-based or RPA flows cannot, with human approval where it matters.',
    value: 'Automation that reaches the judgement calls rules could never cover.',
    highlights: ['AI agents', 'Beyond rules & RPA', 'Human approval'],
    icon: Workflow,
  },
  {
    slug: 'ask-your-data',
    title: 'Ask Your Data',
    description: 'Plain-English questions answered directly from your databases and dashboards.',
    value: 'Insight without waiting for a report or writing a query.',
    highlights: ['Plain English', 'Databases', 'Dashboards'],
    icon: DatabaseZap,
  },
  {
    slug: 'customer-support-ai',
    title: 'Customer Support AI',
    description: 'Ticket routing, suggested replies, voice bots and call summaries.',
    value: 'Faster, more consistent support across tickets and calls.',
    highlights: ['Ticket routing', 'Suggested replies', 'Voice bots', 'Call summaries'],
    icon: Headset,
  },
  {
    slug: 'engineering-productivity',
    title: 'Engineering Productivity',
    description:
      'Automated crash and bug triage, AI code review, test generation and legacy code modernisation.',
    value: 'Engineering time moved from triage and toil to building.',
    highlights: ['Crash & bug triage', 'AI code review', 'Test generation', 'Legacy modernisation'],
    icon: Code,
  },
  {
    slug: 'ai-health-check',
    title: 'AI Health Check',
    description:
      'Improve the accuracy, speed and cost of AI you already run; add evaluation and guardrails; switch models safely.',
    value: 'Get more from the AI you have already invested in.',
    highlights: ['Accuracy', 'Speed', 'Cost', 'Evaluation', 'Guardrails', 'Safe model switching'],
    icon: Activity,
  },
];

// Success-metric examples quoted in the PDF ("Measured outcomes")
export const outcomeMetrics = ['Hours saved', 'Accuracy', 'Cost per transaction'];
