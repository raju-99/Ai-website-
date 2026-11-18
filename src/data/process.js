import { Search, FlaskConical, Hammer, RefreshCw } from 'lucide-react';

// HOW WE ENGAGE — "Start small, scale when results are proven"
export const phases = [
  {
    number: '01',
    title: 'Assess',
    duration: '2 weeks',
    deliverable: 'Use-case map and ROI ranking with a recommended first project.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Prove',
    duration: '4–6 weeks',
    deliverable: 'Working pilot on your real data, measured against agreed metrics.',
    icon: FlaskConical,
  },
  {
    number: '03',
    title: 'Build',
    duration: '8–12 weeks',
    deliverable: 'Secure, tested, integrated production system.',
    icon: Hammer,
  },
  {
    number: '04',
    title: 'Run & Improve',
    duration: 'Monthly',
    deliverable: 'Monitoring, model upgrades and continuous improvement.',
    icon: RefreshCw,
  },
];

export const goNoGo =
  'Each phase ends with a go / no-go decision against agreed success metrics, so you invest more only when the previous phase has delivered.';

export const singlePhase =
  'You can also engage us for a single phase, such as a pilot or an AI health check.';
