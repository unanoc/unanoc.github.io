import trexpLogo from '@/assets/images/projects/trexp.webp'
import youcubeLogo from '@/assets/images/projects/youcube.webp'
import type { Project } from '@/types/content'

export const projects: Project[] = [
  {
    slug: 'trexp',
    name: 'Trexp',
    description: {
      en: 'All your money in one place: accounts, crypto, investments and subscriptions. Log expenses by voice and see exactly where it goes.',
      ru: 'Все деньги в одном месте: счета, крипта, инвестиции и подписки. Расходы — голосом, а статистика покажет, куда они уходят.',
      ko: '계좌, 크립토, 투자, 구독까지 모든 돈을 한곳에서. 지출은 음성으로 기록하고 돈이 어디로 가는지 한눈에 확인하세요.',
    },
    url: 'https://trexp.app/?ref=unanoc',
    appStoreUrl: 'https://trexp.app/u',
    logo: trexpLogo,
    status: 'live',
    since: '2026-07-29',
    users: 781,
  },
  {
    slug: 'youcube',
    name: 'YouCube',
    description: {
      en: "A Rubik's cube in 3D: solve it, race players from around the world, and time solves on your real cube.",
      ru: 'Кубик Рубика в 3D: собирай, соревнуйся с игроками со всего мира и засекай время сборок настоящего кубика.',
      ko: '3D 루빅스 큐브: 직접 맞추고, 전 세계 플레이어와 겨루고, 실물 큐브 기록도 재 보세요.',
    },
    url: 'https://youcube.app/?ref=unanoc',
    appStoreUrl: 'https://apps.apple.com/app/id6845971858',
    logo: youcubeLogo,
    status: 'live',
    since: '2026-12-12',
    users: 4,
  },
]
