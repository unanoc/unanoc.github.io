import trexpLogo from '@/assets/images/projects/trexp.webp'
import youcubeLogo from '@/assets/images/projects/youcube.webp'
import type { Project } from '@/types/content'

export const projects: Project[] = [
  {
    slug: 'trexp',
    name: 'Trexp',
    description: {
      en: 'All your money under control: accounts, crypto, investments, income, expenses and recurring payments — with beautiful stats.',
      ru: 'Все деньги под контролем: счета, крипта, инвестиции, доходы, расходы и регулярные платежи — с красивой статистикой.',
      ko: '모든 돈을 한눈에: 계좌, 크립토, 투자, 수입과 지출, 정기 결제까지 — 보기 좋은 통계와 함께.',
    },
    url: 'https://trexp.app/?ref=unanoc',
    appStoreUrl: 'https://trexp.app/u',
    logo: trexpLogo,
    status: 'live',
    since: '2026-07-10',
    users: 554,
  },
  {
    slug: 'youcube',
    name: 'YouCube',
    description: {
      en: "A 3D Rubik's cube you can solve and race players worldwide, plus a speedcubing timer for your real cube.",
      ru: '3D-кубик Рубика: собирай и соревнуйся с игроками со всего мира. Плюс таймер для сборок настоящего кубика.',
      ko: '3D 루빅스 큐브를 맞추며 전 세계와 경쟁하고, 실물 큐브용 스피드큐빙 타이머도 있어요.',
    },
    url: 'https://youcube.app/?ref=unanoc',
    appStoreUrl: 'https://apps.apple.com/app/id6845971858',
    logo: youcubeLogo,
    status: 'live',
    since: '2026-12-11',
  },
]
