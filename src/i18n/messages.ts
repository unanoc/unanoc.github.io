import type { ProjectStatus } from '@/types/content'
import type { Locale } from './locales'
import type { PluralForms } from './plural'

export type Messages = {
  meta: { title: string; description: string }
  ui: { toggleTheme: string; wave: string; language: string }
  profile: { since: string }
  tenure: { days: PluralForms; years: PluralForms; months: PluralForms }
  projects: { title: string; status: Record<ProjectStatus, string>; users: PluralForms; launched: string; next: string }
  activity: { perYear: PluralForms; perDay: PluralForms; none: string }
  travel: {
    title: string
    countries: PluralForms
    cities: PluralForms
    globe: string
    globeView: string
    mapView: string
  }
}

const en: Messages = {
  meta: { title: 'Daniel — solo developer', description: 'I build crypto infra by day and ship my own apps by night.' },
  ui: { toggleTheme: 'Toggle theme', wave: 'Wave', language: 'Language' },
  profile: { since: 'since {date}' },
  tenure: {
    days: { one: '{n} day', other: '{n} days' },
    years: { one: '{n} yr', other: '{n} yrs' },
    months: { one: '{n} mo', other: '{n} mos' },
  },
  projects: {
    title: 'Projects',
    status: { live: 'active', building: 'in progress', sold: 'sold', archived: 'inactive' },
    users: { one: 'user', other: 'users' },
    launched: 'launched {date}',
    next: 'in the works',
  },
  activity: {
    perYear: { one: '{n} contribution in the last year', other: '{n} contributions in the last year' },
    perDay: { one: '{n} contribution', other: '{n} contributions' },
    none: 'No contributions',
  },
  travel: {
    title: 'Travel',
    countries: { one: '{n} country', other: '{n} countries' },
    cities: { one: '{n} city', other: '{n} cities' },
    globe: 'Globe with visited countries',
    globeView: 'Globe',
    mapView: 'World map',
  },
}

const ru: Messages = {
  meta: {
    title: 'Daniel — соло-разработчик',
    description: 'Днём строю криптоинфраструктуру, а ночью выпускаю свои приложения.',
  },
  ui: { toggleTheme: 'Сменить тему', wave: 'Помахать', language: 'Язык' },
  profile: { since: 'с {date}' },
  tenure: {
    days: { one: '{n} день', few: '{n} дня', many: '{n} дней', other: '{n} дня' },
    years: { one: '{n} год', few: '{n} года', many: '{n} лет', other: '{n} года' },
    months: { other: '{n} мес' },
  },
  projects: {
    title: 'Проекты',
    status: { live: 'активно', building: 'в работе', sold: 'продан', archived: 'неактивно' },
    users: { one: 'юзер', few: 'юзера', many: 'юзеров', other: 'юзера' },
    launched: 'запуск {date}',
    next: 'в процессе',
  },
  activity: {
    perYear: {
      one: '{n} контрибуция за год',
      few: '{n} контрибуции за год',
      many: '{n} контрибуций за год',
      other: '{n} контрибуции за год',
    },
    perDay: { one: '{n} контрибуция', few: '{n} контрибуции', many: '{n} контрибуций', other: '{n} контрибуции' },
    none: 'Нет контрибуций',
  },
  travel: {
    title: 'Путешествия',
    countries: { one: '{n} страна', few: '{n} страны', many: '{n} стран', other: '{n} страны' },
    cities: { one: '{n} город', few: '{n} города', many: '{n} городов', other: '{n} города' },
    globe: 'Глобус с посещёнными странами',
    globeView: 'Глобус',
    mapView: 'Карта мира',
  },
}

const ko: Messages = {
  meta: { title: 'Daniel — 1인 개발자', description: '낮에는 크립토 인프라를 만들고, 밤에는 제 앱을 출시합니다.' },
  ui: { toggleTheme: '테마 변경', wave: '손 흔들기', language: '언어' },
  profile: { since: '{date}부터' },
  tenure: {
    days: { other: '{n}일' },
    years: { other: '{n}년' },
    months: { other: '{n}개월' },
  },
  projects: {
    title: '프로젝트',
    status: { live: '운영 중', building: '개발 중', sold: '매각', archived: '중단' },
    users: { other: '사용자' },
    launched: '{date} 출시',
    next: '준비 중',
  },
  activity: {
    perYear: { other: '지난 1년간 {n}회 기여' },
    perDay: { other: '{n}회 기여' },
    none: '기여 없음',
  },
  travel: {
    title: '여행',
    countries: { other: '{n}개국' },
    cities: { other: '도시 {n}곳' },
    globe: '방문한 나라가 표시된 지구본',
    globeView: '지구본',
    mapView: '세계 지도',
  },
}

export const MESSAGES: Record<Locale, Messages> = { en, ru, ko }
