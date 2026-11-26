import { CONTACT } from './contact'
import { PUBLICATION } from './publication'
import { DataUtil } from './utils'

interface Props {
  content: string
  startDate: Date
}

interface Post extends Props {}
class Post {
  constructor(props: Props) {
    Object.assign(this, props)
  }
}

export const POSTS = DataUtil.sortByTime([
  new Post({
    content: `🎉 [MathCog](${PUBLICATION.mathCog.link?.['Paper']}) is accepted to LAK2027!`,
    startDate: new Date('2026-11-25'),
  }),
  new Post({
    content: `🏆 [RelianceScope](${PUBLICATION.relianceScope.link?.['Website']}) received the best paper award at L@S2026!`,
    startDate: new Date('2026-07-04'),
  }),
  new Post({
    content: `🇰🇷 I will visit Seoul in July to present [RelianceScope](${PUBLICATION.relianceScope.link?.['Website']}) at L@S2026.`,
    startDate: new Date('2026-06-01'),
  }),
  new Post({
    content: `🎉 [RelianceScope](${PUBLICATION.relianceScope.link?.['Website']}) is accepted to L@S2026!`,
    startDate: new Date('2026-04-12'),
  }),
  new Post({
    content: `🇪🇸 I will visit Barcelona in April to attend CHI2026.`,
    startDate: new Date('2026-03-09'),
  }),
  new Post({
    content: `🏆 ["When Scaffolding Breaks" paper](${PUBLICATION.scaffoldingBreaks.link?.['Paper']}) received a best paper award at CHI2026!`,
    startDate: new Date('2026-03-08'),
  }),
  new Post({
    content: `🎉 A [paper I contributed to](${PUBLICATION.scaffoldingBreaks.link?.['Paper']}) is accepted to CHI2026!`,
    startDate: new Date('2026-01-16'),
  }),
  new Post({
    content: `🧳 Started my PhD at [UMich Lifelong Learning Lab](https://web.eecs.umich.edu/~xwanghci/lab.html).`,
    startDate: new Date('2025-08-18'),
  }),
  new Post({
    content: `🚀 I successfully defended my Master's thesis!`,
    startDate: new Date('2025-06-11'),
  }),
  new Post({
    content: `🎉 [My citation](${CONTACT.googleScholar.link}) reached 100!`,
    startDate: new Date('2025-04-30'),
  }),
  new Post({
    content: `🔥 Solved 1500 [LeetCode problems](${CONTACT.leetcode.link})!`,
    startDate: new Date('2025-04-12'),
  }),
  new Post({
    content: `🌸 I will visit Yokohama to present [TeachTune](${PUBLICATION.teachtune.link?.['Website']}) at CHI2025.`,
    startDate: new Date('2025-03-14'),
  }),
  new Post({
    content: `✈️ I will visit the University of Michigan on Mar 20-21st.`,
    startDate: new Date('2025-03-14'),
  }),
  new Post({
    content: `✈️ I will visit UC San Diego on Feb 5-7th.`,
    startDate: new Date('2025-01-24'),
  }),
  new Post({
    content: `🎉 [TeachTune](${PUBLICATION.teachtune.link?.['Paper']}) is accepted to CHI2025!`,
    startDate: new Date('2025-01-17'),
  }),
  new Post({
    content: `🇺🇸 I will visit Atlanta to present a [WIP paper at L@S](${PUBLICATION.hamamathWIP.link?.['Paper']}).`,
    startDate: new Date('2024-06-10'),
  }),
  new Post({
    content: '🌺 I will attend CHI in person to give a presentation.',
    startDate: new Date('2024-05-05'),
  }),
  new Post({
    content: `🎉 Got an acceptance for a [C&C paper](${PUBLICATION.inActionFeedback.link?.['Paper']})!`,
    startDate: new Date('2024-05-02'),
  }),
  new Post({
    content: `🏆 [TeachYou](${PUBLICATION.teachyou.link?.['Paper']}) received an honorable mention award at CHI2024!`,
    startDate: new Date('2024-04-27'),
  }),
  new Post({
    content: `🎉 [TeachYou](${PUBLICATION.teachyou.link?.['Paper']}) is accepted to CHI2024!`,
    startDate: new Date('2024-01-19'),
  }),
  new Post({
    content: '💅 Redesigned the website! Hope you like it.',
    startDate: new Date('2023-10-10'),
  }),
  new Post({
    content: `🎉 [CodeTree](${PUBLICATION.codeTree.link?.['Paper']}) and [ProcessGallery](${PUBLICATION.processGallery.link?.['ACM DL']}) are accepted to CSCW2024!`,
    startDate: new Date('2023-09-19'),
  }),
  new Post({
    content: `🔥 Solved 1000 [LeetCode problems](${CONTACT.leetcode.link})!`,
    startDate: new Date('2023-01-19'),
  }),
  new Post({
    content: '🚀 Submitted my first first-author full paper to CHI successfully.',
    startDate: new Date('2022-09-19'),
  }),
  new Post({
    content: `🧳 Started summer internship at [UCSD Design Lab](https://designlab.ucsd.edu).`,
    startDate: new Date('2022-06-27'),
  }),
  new Post({
    content: `🔥 Solved 500 [LeetCode problems](${CONTACT.leetcode.link})!`,
    startDate: new Date('2022-02-23'),
  }),
  new Post({
    content: '🧳 Left VCNC.',
    startDate: new Date('2021-10-08'),
  }),
])
