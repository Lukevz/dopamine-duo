export type ResourceCategory = 'Community tool' | 'Research';

export interface CommunityResource {
  name: string;
  url: string;
  category: ResourceCategory;
  description: string;
  meta?: string;
  cta?: string;
}

export const communityResources: CommunityResource[] = [
  {
    name: 'Simpatico',
    url: 'https://besimpatico.com/',
    category: 'Community tool',
    description:
      'A free “how to work with me” guide for work. Take a ~20-minute assessment to discover your Work Archetype and create a shareable Personal User Manual (communication style, environment needs, stress recovery), with deeper Work DNA tools, SIA assistant, and Team Playbooks.',
    cta: 'Visit Simpatico',
  },
  {
    name: 'ADHD as a circadian rhythm disorder: evidence and implications for chronotherapy',
    url: 'https://www.frontiersin.org/journals/psychiatry/articles/10.3389/fpsyt.2025.1697900/full',
    category: 'Research',
    meta: 'Brandon Luu & Nicholas Fabiano · Frontiers in Psychiatry, Vol. 16 (2025)',
    description:
      'An open-access perspective paper synthesizing the strong link between ADHD and delayed sleep-wake rhythms—including delayed melatonin onset (around 90 minutes later in adults)—and how chronotherapy habits like fixed wake times, morning bright light, evening light limits, and targeted melatonin can support symptoms.',
    cta: 'Read the paper',
  },
];
