export type ThemeMode =
  | 'light'
  | 'dark-charcoal'
  | 'dark-cool'
  | 'dark-current'
  | 'oled-soft'
  | 'oled-crisp'
  | 'oled-stealth'

export interface ThemeMeta {
  label: string
  icon: string
  isDark: boolean
  isOled: boolean
}

export const themeOrder: ThemeMode[] = [
  'light',
  'dark-charcoal',
  'dark-cool',
  'dark-current',
  'oled-soft',
  'oled-crisp',
  'oled-stealth'
]

const themeMetaMap: Record<ThemeMode, ThemeMeta> = {
  light: { label: 'LIGHT', icon: 'lucide:sun', isDark: false, isOled: false },
  'dark-charcoal': { label: 'CHARCOAL', icon: 'lucide:moon', isDark: true, isOled: false },
  'dark-cool': { label: 'COOL', icon: 'lucide:moon', isDark: true, isOled: false },
  'dark-current': { label: 'DARK', icon: 'lucide:moon', isDark: true, isOled: false },
  'oled-soft': { label: 'OLED SOFT', icon: 'lucide:contrast', isDark: true, isOled: true },
  'oled-crisp': { label: 'OLED CRISP', icon: 'lucide:contrast', isDark: true, isOled: true },
  'oled-stealth': { label: 'OLED STEALTH', icon: 'lucide:contrast', isDark: true, isOled: true }
}

const isValidThemeMode = (value: string | null): value is ThemeMode => {
  return value !== null && themeOrder.includes(value as ThemeMode)
}

export const useTheme = () => {
  const theme = useState<ThemeMode>('theme-mode', () => 'light')
  const isInitialized = useState<boolean>('theme-initialized', () => false)

  const currentMeta = computed<ThemeMeta>(() => themeMetaMap[theme.value])
  const isDark = computed<boolean>(() => currentMeta.value.isDark)
  const isOled = computed<boolean>(() => currentMeta.value.isOled)
  const themeLabel = computed<string>(() => currentMeta.value.label)
  const themeIcon = computed<string>(() => currentMeta.value.icon)

  const nextThemeMode = computed<ThemeMode>(() => {
    const idx = themeOrder.indexOf(theme.value)
    return themeOrder[(idx + 1) % themeOrder.length] ?? 'light'
  })

  const nextThemeLabel = computed<string>(() => themeMetaMap[nextThemeMode.value].label)

  const syncDom = (mode: ThemeMode) => {
    if (!import.meta.client) return
    const meta = themeMetaMap[mode]
    document.documentElement.dataset.theme = mode
    document.documentElement.classList.toggle('dark', meta.isDark)
    document.documentElement.classList.toggle('oled', meta.isOled)
  }

  const applyTheme = (mode: ThemeMode) => {
    theme.value = mode
    if (!import.meta.client) return
    syncDom(mode)
    localStorage.setItem('theme', mode)
  }

  const initTheme = () => {
    if (!import.meta.client || isInitialized.value) return
    const saved = localStorage.getItem('theme')

    if (isValidThemeMode(saved)) {
      theme.value = saved
    } else if (saved === 'dark' || saved === 'dark-slate') {
      theme.value = 'dark-charcoal'
    } else if (saved === null && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      theme.value = 'dark-charcoal'
    } else {
      theme.value = 'light'
    }

    syncDom(theme.value)
    isInitialized.value = true
  }

  const toggleTheme = () => {
    applyTheme(nextThemeMode.value)
  }

  return {
    theme,
    isInitialized,
    isDark,
    isOled,
    themeLabel,
    themeIcon,
    nextThemeLabel,
    initTheme,
    toggleTheme
  }
}
