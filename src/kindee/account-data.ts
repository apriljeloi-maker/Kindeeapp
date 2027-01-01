import { allergens, categories, dateKey, emptyProfile, type Food, type Profile } from './kindee'

export type Lang = 'th' | 'en' | 'zh'
export type MealEntry = { id: string; name: string; day: string }
export type Account = { email: string; profile: Profile; lang: Lang | null; music: boolean; foods: Food[]; history: MealEntry[] }
export const object = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}
export const isLang = (value: unknown): value is Lang => value === 'th' || value === 'en' || value === 'zh'
const text = (value: unknown, max: number) => typeof value === 'string' ? value.trim().slice(0, max) : ''
const date = (value: unknown) => {
  const key = text(value, 16)
  if (!/^(19\d\d|20\d\d|21\d\d)-\d\d-\d\d$/.test(key)) return ''
  const check = new Date(`${key}T00:00:00Z`)
  return Number.isFinite(+check) && check.toISOString().slice(0, 10) === key ? key : ''
}
const numeric = (value: unknown, min: number, max: number) => {
  const input = text(value, 12)
  return /^\d+(\.\d+)?$/.test(input) && +input >= min && +input <= max ? input : ''
}
export const activityKeys = ['น้อย', 'ปานกลาง', 'ค่อนข้างมาก', 'มาก']
export function cleanProfile(value: unknown): Profile {
  const x = object(value)
  const birth = date(x.birth)
  return {
    ...emptyProfile,
    name: text(x.name, 50), birth: birth && birth <= dateKey(new Date()) ? birth : '',
    sex: ['female', 'male', 'unspecified'].includes(String(x.sex)) ? String(x.sex) : '',
    height: numeric(x.height, 30, 300), weight: numeric(x.weight, 1, 500),
    activity: activityKeys.includes(String(x.activity)) ? String(x.activity) : '',
    goal: text(x.goal, 160), likes: text(x.likes, 160), dislikes: text(x.dislikes, 160),
    otherAllergies: text(x.otherAllergies, 200),
    allergies: Array.isArray(x.allergies) ? allergens.map(a => a[0]).filter(a => (x.allergies as unknown[]).includes(a)) : [],
  }
}
export function cleanFood(value: unknown): Omit<Food, 'id'> {
  const x = object(value)
  return {
    name: text(x.name, 100), brand: text(x.brand, 100),
    category: categories.find(c => c === x.category) ?? categories[0],
    kcal: numeric(x.kcal, 0, 100000), serving: text(x.serving, 75), expiry: date(x.expiry),
    protein: numeric(x.protein, 0, 10000), carbs: numeric(x.carbs, 0, 10000),
    fat: numeric(x.fat, 0, 10000), sugars: numeric(x.sugars, 0, 10000), sodium: numeric(x.sodium, 0, 100000),
  }
}
export function cleanMeal(value: unknown): Omit<MealEntry, 'id'> {
  const x = object(value)
  return { name: text(x.name, 100), day: date(x.day) }
}
