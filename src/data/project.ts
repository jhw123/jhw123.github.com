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
