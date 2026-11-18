import {
  Umbrella,
  Landmark,
  Stethoscope,
  ShoppingCart,
  Film,
  Factory,
  Truck,
  GraduationCap,
  Scale,
  Server,
} from 'lucide-react';

// "Use cases by industry" — every use case listed in the PDF.
export const industries = [
  {
    name: 'Insurance',
    useCases: ['Claims automation', 'Underwriting assistance', 'Fraud detection', 'Policy Q&A'],
    icon: Umbrella,
    hue: 'blue',
  },
  {
    name: 'Banking and Fintech',
    useCases: ['KYC automation', 'Credit memo drafting', 'Compliance assistant', 'Transaction fraud'],
    icon: Landmark,
    hue: 'emerald',
  },
  {
    name: 'Healthcare',
    useCases: ['Clinical documentation', 'Prior authorisation', 'Patient engagement bots'],
    icon: Stethoscope,
    hue: 'rose',
  },
  {
    name: 'Retail and E-commerce',
    useCases: ['Catalogue enrichment', 'Personalised recommendations', 'Shopping assistants'],
    icon: ShoppingCart,
    hue: 'amber',
  },
  {
    name: 'Media, OTT and Entertainment',
    useCases: ['Metadata tagging', 'Recommendations', 'Subtitles and dubbing', 'Highlight clips'],
    icon: Film,
    hue: 'violet',
  },
  {
    name: 'Manufacturing',
    useCases: ['Visual quality inspection', 'Predictive maintenance', 'SOP copilots'],
    icon: Factory,
    hue: 'orange',
  },
  {
    name: 'Logistics and Supply Chain',
    useCases: ['ETA prediction', 'Demand prediction', 'Shipping document processing'],
    icon: Truck,
    hue: 'cyan',
  },
  {
    name: 'Education',
    useCases: ['AI tutors', 'Assessment and grading support', 'Course content generation'],
    icon: GraduationCap,
    hue: 'pink',
  },
  {
    name: 'Legal and HR',
    useCases: ['Contract review', 'Policy assistants', 'Resume screening'],
    icon: Scale,
    hue: 'indigo',
  },
  {
    name: 'Technology and IT Services',
    useCases: ['Code migration', 'Test automation', 'AIOps and incident triage'],
    icon: Server,
    hue: 'teal',
  },
];

export const businessFunctions = [
  'Customer service',
  'Sales and marketing',
  'Finance',
  'HR',
  'Legal',
  'Operations',
  'IT and engineering',
];

// Static class strings so Tailwind can see them at build time.
export const hueClasses = {
  blue: { icon: 'text-blue-300 bg-blue-500/15', chip: 'bg-blue-400/10 text-blue-200 border-blue-300/20', bar: 'bg-blue-500' },
  emerald: { icon: 'text-emerald-300 bg-emerald-500/15', chip: 'bg-emerald-400/10 text-emerald-200 border-emerald-300/20', bar: 'bg-emerald-500' },
  rose: { icon: 'text-rose-300 bg-rose-500/15', chip: 'bg-rose-400/10 text-rose-200 border-rose-300/20', bar: 'bg-rose-500' },
  amber: { icon: 'text-amber-300 bg-amber-500/15', chip: 'bg-amber-400/10 text-amber-200 border-amber-300/20', bar: 'bg-amber-500' },
  violet: { icon: 'text-violet-300 bg-violet-500/15', chip: 'bg-violet-400/10 text-violet-200 border-violet-300/20', bar: 'bg-violet-500' },
  orange: { icon: 'text-orange-300 bg-orange-500/15', chip: 'bg-orange-400/10 text-orange-200 border-orange-300/20', bar: 'bg-orange-500' },
  cyan: { icon: 'text-cyan-300 bg-cyan-500/15', chip: 'bg-cyan-400/10 text-cyan-200 border-cyan-300/20', bar: 'bg-cyan-500' },
  pink: { icon: 'text-pink-300 bg-pink-500/15', chip: 'bg-pink-400/10 text-pink-200 border-pink-300/20', bar: 'bg-pink-500' },
  indigo: { icon: 'text-indigo-300 bg-indigo-500/15', chip: 'bg-indigo-400/10 text-indigo-200 border-indigo-300/20', bar: 'bg-indigo-500' },
  teal: { icon: 'text-teal-300 bg-teal-500/15', chip: 'bg-teal-400/10 text-teal-200 border-teal-300/20', bar: 'bg-teal-500' },
};
