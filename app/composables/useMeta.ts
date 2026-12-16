import {
  siteProfile,
  siteSeoImageMap,
  siteSeoImages,
  socialLinks,
  type SeoImageVariant
} from '~/data/portfolio'
import type { ThemeMode } from '~/composables/useTheme'

export interface ThemeFaviconSet {
  svg: string
  ico: string
  themeColor: string
}

export interface PageMetaInput {
  title: string | (() => string)
  description: string | (() => string)
  ogTitle?: string | (() => string)
  ogDescription?: string | (() => string)
}

const DEFAULT_FAVICON_SET: ThemeFaviconSet = {
  svg: '/favicon_screen_adactive.svg',
  ico: '/favicon.ico',
  themeColor: '#171717'
}

const themeFaviconMap: Record<ThemeMode, ThemeFaviconSet> = {
  light: {
    svg: '/favicon_screen_light.svg',
    ico: '/favicon_light.ico',
    themeColor: '#ffffff'
  },
  'dark-charcoal': {
    svg: '/favicon_screen_dark.svg',
    ico: '/favicon_dark.ico',
    themeColor: '#171717'
  },
  'dark-cool': {
    svg: '/favicon_screen_dark.svg',
    ico: '/favicon_dark.ico',
    themeColor: '#18181b'
  },
  'dark-current': {
    svg: '/favicon_screen_dark.svg',
    ico: '/favicon_dark.ico',
    themeColor: '#0a0a0a'
  },
  'oled-soft': {
    svg: '/favicon_screen_oled.svg',
    ico: '/favicon_oled.ico',
    themeColor: '#000000'
  },
  'oled-crisp': {
    svg: '/favicon_screen_oled.svg',
    ico: '/favicon_oled.ico',
    themeColor: '#000000'
  },
  'oled-stealth': {
    svg: '/favicon_screen_oled.svg',
    ico: '/favicon_oled.ico',
    themeColor: '#000000'
  }
}

const resolveText = (value: string | (() => string)): string =>
  typeof value === 'function' ? value() : value

const resolveSeoImageVariant = (userAgent: string): SeoImageVariant => {
  if (/pinterest/i.test(userAgent)) return 'portrait'
  if (/instagram|line-poker|\bline\//i.test(userAgent)) return 'square'
  return 'landscape'
}

const appendVaryHeader = (
  existing: string | number | string[] | undefined,
  value: string
): string => {
  const parts = (
    Array.isArray(existing)
      ? existing
      : existing !== undefined
        ? [String(existing)]
        : []
  )
    .flatMap((entry) => entry.split(','))
    .map((entry) => entry.trim())
    .filter(Boolean)

  if (!parts.some((entry) => entry.toLowerCase() === value.toLowerCase())) {
    parts.push(value)
  }

  return parts.join(', ')
}

export const useMeta = () => {
  const { theme, isInitialized } = useTheme()

  const activeFavicon = computed<ThemeFaviconSet>(() =>
    isInitialized.value ? themeFaviconMap[theme.value] : DEFAULT_FAVICON_SET
  )

  const themeColorMeta = computed(() => {
    if (isInitialized.value) {
      return [
        {
          key: 'theme-color',
          name: 'theme-color',
          content: activeFavicon.value.themeColor
        }
      ]
    }
    return [
      {
        key: 'theme-color-light',
        name: 'theme-color',
        content: '#ffffff',
        media: '(prefers-color-scheme: light)'
      },
      {
        key: 'theme-color-dark',
        name: 'theme-color',
        content: '#171717',
        media: '(prefers-color-scheme: dark)'
      }
    ]
  })

  const initSiteMeta = () => {
    const seoVariant = useState<SeoImageVariant>('seo-image-variant', () =>
      import.meta.server
        ? resolveSeoImageVariant(useRequestHeader('user-agent') ?? '')
        : 'landscape'
    )

    if (import.meta.server) {
      const varyHeader = useResponseHeader('vary')
      varyHeader.value = appendVaryHeader(varyHeader.value, 'User-Agent')
    }

    const activeSeoImage = computed(() => siteSeoImageMap[seoVariant.value])

    useHead({
      link: [
        {
          key: 'favicon-ico',
          rel: 'icon',
          type: 'image/x-icon',
          sizes: '16x16 32x32 48x48',
          href: () => activeFavicon.value.ico
        },
        {
          key: 'favicon-svg',
          rel: 'icon',
          type: 'image/svg+xml',
          href: () => activeFavicon.value.svg
        }
      ],
      meta: themeColorMeta
    })

    useSeoMeta({
      ogType: 'website',
      ogSiteName: siteProfile.domain,
      ogLocale: 'en_US',
      ogImage: () => activeSeoImage.value.url,
      ogImageSecureUrl: () => activeSeoImage.value.secureUrl,
      ogImageType: () => activeSeoImage.value.type,
      ogImageWidth: () => activeSeoImage.value.width,
      ogImageHeight: () => activeSeoImage.value.height,
      ogImageAlt: () => activeSeoImage.value.alt,
      twitterCard: 'summary_large_image',
      twitterImage: () => activeSeoImage.value.url,
      twitterImageAlt: () => activeSeoImage.value.alt
    })

    useSchemaOrg([
      definePerson({
        name: 'Muhamad Matin',
        alternateName: siteProfile.nickname,
        url: siteProfile.siteUrl,
        image: siteProfile.ogImageSquare,
        sameAs: socialLinks
          .filter((link) => link.external)
          .map((link) => link.href)
      }),
      defineWebSite({
        name: siteProfile.domain,
        url: siteProfile.siteUrl,
        description:
          'Muhamad Matin is a Laravel & Full-Stack Web Developer working with Vue.js, Nuxt, and MySQL. Past roles, 14 web projects, and certificates.'
      }),
      defineWebPage({
        image: siteSeoImages.map((item) => item.url)
      })
    ])
  }

  const setPageMeta = (input: PageMetaInput) => {
    const resolvedOgTitle = () => resolveText(input.ogTitle ?? input.title)
    const resolvedOgDescription = () =>
      resolveText(input.ogDescription ?? input.description)

    useSeoMeta({
      title: input.title,
      description: input.description,
      ogTitle: resolvedOgTitle,
      ogDescription: resolvedOgDescription,
      twitterTitle: resolvedOgTitle,
      twitterDescription: resolvedOgDescription
    })
  }

  return {
    activeFavicon,
    initSiteMeta,
    setPageMeta
  }
}
