import { DataUtil } from './utils'

interface Props {
  title: string
  startDate: Date
  endDate?: Date
  imagePath: string
  description: string
  link?: Record<string, string>
}

interface Project extends Props {}
class Project {
  constructor(props: Props) {
    Object.assign(this, props)
  }

  get links(): [string, string][] {
    return Object.keys(this.link || {}).map(key => [key, this.link![key]])
  }
}

export const PROJECT = {
  helpCoach: new Project({
    title: 'HelpCoach: Scaffolding Targeted AI Help-Seeking During Problem-Solving',
    startDate: new Date('2026-03'),
    imagePath: '/posters/helpcoach.webp',
    description:
      'Students increasingly turn to AI for help with problem-solving, yet they struggle to formulate targeted questions. We developed HelpCoach, an add-on for chat interfaces that helps students formulate knowledge-and scaffold-specific questions and receive targeted help during problem solving.',
    link: { Paper: 'https://arxiv.org/abs/2609.28918' },
  }),
  link: new Project({
    title: 'LINK: A Corpus-Grounded Design Pattern Library for Educational Technologies',
    startDate: new Date('2026-05'),
    imagePath: '/posters/link.webp',
    description:
      'Designing learning interfaces is often an ill-structured problem: effective solutions depend on learning goals, subject matter, learner characteristics, and interaction context. This work surfaces these links to help designers integrate knowledge from learning sciences, interaction design, and subject domains when translating learning goals into interface decisions.',
    link: { Paper: 'https://arxiv.org/abs/2610.04154' },
  }),
} as const
export const PROJECTS = DataUtil.sortByTime(Object.values(PROJECT))
