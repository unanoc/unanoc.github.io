import trexpLogo from '@/assets/images/projects/trexp.webp'
import youcubeLogo from '@/assets/images/projects/youcube.webp'
import type { Project } from '@/types/content'

export const projects: Project[] = [
  {
    slug: 'trexp',
    name: 'Trexp',
    description: {
      en: 'A personal finance tracker for accounts, crypto, investments and subscriptions. You can log expenses just by saying them.',
      ru: 'Учёт личных финансов: счета, крипта, инвестиции и подписки в одном приложении. Траты можно просто надиктовать.',
      ko: '계좌, 크립토, 투자, 구독을 한 앱에서 관리하는 가계부. 지출은 말로 기록할 수 있어요.',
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
      en: "A Rubik's cube on your phone: solve it in 3D and compete with other players online. There's also a timer for your real cube.",
      ru: 'Кубик Рубика в телефоне: собирай в 3D и соревнуйся с другими игроками онлайн. Есть таймер для настоящего кубика.',
      ko: '폰으로 즐기는 루빅스 큐브. 3D로 맞추고 다른 플레이어와 온라인으로 대결해요. 실물 큐브용 타이머도 있어요.',
    },
    url: 'https://youcube.app/?ref=unanoc',
    appStoreUrl: 'https://apps.apple.com/app/id6845971858',
    logo: youcubeLogo,
    status: 'live',
    since: '2026-12-12',
    users: 4,
  },
]
