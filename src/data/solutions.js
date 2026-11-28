import { Network, AudioLines, Target, Clapperboard, TrendingUp, ScanEye, Rocket } from 'lucide-react';

// 02 · BUILD — "Build Your Solutions in AI"
export const solutions = [
  {
    slug: 'multi-agent-systems',
    title: 'Multi-Agent Systems',
    description: 'End-to-end automation of processes such as claims, onboarding or procurement.',
    examples: ['Claims', 'Onboarding', 'Procurement'],
    icon: Network,
  },
  {
    slug: 'voice-ai-agents',
    title: 'Voice AI Agents',
    description: 'Round-the-clock handling of sales, support and appointment calls.',
    examples: ['Sales calls', 'Support calls', 'Appointment calls'],
    icon: AudioLines,
  },
  {
    slug: 'recommendation-personalisation',
    title: 'Recommendation and Personalisation',
    description: 'Higher engagement and conversion through relevant content and offers.',
    examples: ['Relevant content', 'Relevant offers', 'Engagement', 'Conversion'],
    icon: Target,
  },
  {
    slug: 'generative-media',
    title: 'Generative Media',
    description: 'Faster production of video, images, dubbing and subtitles.',
    examples: ['Video', 'Images', 'Dubbing', 'Subtitles'],
    icon: Clapperboard,
  },
  {
    slug: 'predictive-ml',
    title: 'Predictive Machine Learning',
    description: 'Early warning on churn, fraud, demand and equipment failure.',
    examples: ['Churn', 'Fraud', 'Demand', 'Equipment failure'],
    icon: TrendingUp,
  },
  {
    slug: 'computer-vision',
    title: 'Computer Vision',
    description: 'Automated quality inspection, safety monitoring and shelf analytics.',
    examples: ['Quality inspection', 'Safety monitoring', 'Shelf analytics'],
    icon: ScanEye,
  },
  {
    slug: 'ai-native-products',
    title: 'AI-Native Products',
    description:
      'New AI-first digital products and SaaS offerings for your customers, designed with you from product strategy and UX through to launch and scale.',
    examples: ['Product strategy', 'UX', 'Launch', 'Scale'],
    icon: Rocket,
    featured: true,
  },
];

// The journey named in the PDF for AI-native products
export const productJourney = ['Product strategy', 'UX', 'Launch', 'Scale'];
