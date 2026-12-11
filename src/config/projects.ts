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
      en: "A 3D Rubik's cube in your pocket, a global leaderboard where every solve is verified, and a speedcubing timer for your real cube.",
      ru: 'Кубик Рубика в 3D в кармане, мировой рейтинг, где каждая сборка проверяется, и таймер для спидкубинга под настоящий кубик.',
      ko: '주머니 속 3D 루빅스 큐브, 모든 풀이를 검증하는 글로벌 리더보드, 그리고 실제 큐브를 위한 스피드큐빙 타이머.',
    },
    url: 'https://youcube.app/?ref=unanoc',
    appStoreUrl: 'https://apps.apple.com/app/id6845971858',
    logo: youcubeLogo,
    status: 'live',
    since: '2026-12-11',
  },
]
