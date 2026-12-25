<script setup lang="ts">
import {
  siteProfile,
  siteSeoImageMap,
  siteSeoImages,
  socialLinks,
  type SeoImageVariant,
} from "~/data/portfolio";
import type { ThemeMode } from "~/composables/useTheme";

interface ThemeFaviconSet {
  ico: string;
  themeColor: string;
}

const DEFAULT_FAVICON_SET: ThemeFaviconSet = {
  ico: "/favicon.ico",
  themeColor: "#171717",
};

const themeFaviconMap: Record<ThemeMode, ThemeFaviconSet> = {
  light: { ico: "/favicon_light.ico", themeColor: "#ffffff" },
  "dark-charcoal": { ico: "/favicon_dark.ico", themeColor: "#171717" },
  "dark-cool": { ico: "/favicon_dark.ico", themeColor: "#18181b" },
  "dark-current": { ico: "/favicon_dark.ico", themeColor: "#0a0a0a" },
  "oled-soft": { ico: "/favicon_oled.ico", themeColor: "#000000" },
  "oled-crisp": { ico: "/favicon_oled.ico", themeColor: "#000000" },
  "oled-stealth": { ico: "/favicon_oled.ico", themeColor: "#000000" },
};

const resolveSeoImageVariant = (userAgent: string): SeoImageVariant => {
  if (/pinterest/i.test(userAgent)) return "portrait";
  if (/instagram|line-poker|\bline\//i.test(userAgent)) return "square";
  return "landscape";
};

const appendVaryHeader = (
  existing: string | number | string[] | undefined,
  value: string,
): string => {
  const parts = (
    Array.isArray(existing)
      ? existing
      : existing !== undefined
        ? [String(existing)]
        : []
  )
    .flatMap((entry) => entry.split(","))
    .map((entry) => entry.trim())
    .filter(Boolean);

  if (!parts.some((entry) => entry.toLowerCase() === value.toLowerCase())) {
    parts.push(value);
  }

  return parts.join(", ");
};

const route = useRoute();
const { theme, isInitialized, initTheme } = useTheme();

const currentPath = computed<string>(() => route.path || "/");
const currentUrl = withSiteUrl(currentPath);

const activeFavicon = computed<ThemeFaviconSet>(() =>
  isInitialized.value ? themeFaviconMap[theme.value] : DEFAULT_FAVICON_SET,
);

const themeColorMeta = computed(() => {
  if (isInitialized.value) {
    return [
      {
        key: "theme-color",
        name: "theme-color",
        content: activeFavicon.value.themeColor,
      },
    ];
  }
  return [
    {
      key: "theme-color-light",
      name: "theme-color",
      content: "#ffffff",
      media: "(prefers-color-scheme: light)",
    },
    {
      key: "theme-color-dark",
      name: "theme-color",
      content: "#171717",
      media: "(prefers-color-scheme: dark)",
    },
  ];
});

const seoVariant = useState<SeoImageVariant>("seo-image-variant", () =>
  import.meta.server
    ? resolveSeoImageVariant(useRequestHeader("user-agent") ?? "")
    : "landscape",
);

if (import.meta.server) {
  const varyHeader = useResponseHeader("vary");
  varyHeader.value = appendVaryHeader(varyHeader.value, "User-Agent");
}

const activeSeoImage = computed(() => siteSeoImageMap[seoVariant.value]);

useHead({
  bodyAttrs: {
    class:
      "bg-theme-bg text-theme-text font-sans antialiased selection:bg-theme-accent/15 selection:text-theme-accent transition-colors duration-200",
  },
  meta: themeColorMeta,
});

useSchemaOrg([
  definePerson({
    name: "Muhamad Matin",
    alternateName: siteProfile.nickname,
    url: siteProfile.siteUrl,
    image: siteProfile.ogImageSquare,
    sameAs: socialLinks
      .filter((link) => link.external)
      .map((link) => link.href),
  }),
  defineWebSite({
    name: "Muhamad Matin Portfolio",
    url: siteProfile.siteUrl,
    description:
      "Laravel & Full-Stack Web Developer working with Vue.js, Nuxt, and MySQL. Past roles, 14 web projects, and certificates.",
  }),
  defineWebPage({
    image: siteSeoImages.map((item) => item.url),
  }),
]);

onMounted(() => {
  initTheme();
});
</script>

<template>
  <div>
    <Head>
      <!-- Google Search Console Verification -->
      <Meta
        name="google-site-verification"
        content="ncQbs7NO4o7Kqbi52iJFLJwFkgho9AW43lM5F4YH694"
      />

      <!-- Global SEO Meta -->
      <Meta
        name="keywords"
        content="Muhamad Matin, Matin, Muhamad Matin portfolio, Laravel developer, Full-Stack Web Developer, Vue.js developer, Nuxt developer, Livewire, Tailwind CSS, MySQL, web developer Indonesia, Surabaya"
      />
      <Link
        key="favicon-ico"
        rel="icon"
        type="image/x-icon"
        sizes="16x16 32x32 48x48"
        :href="activeFavicon.ico"
      />

      <!-- Open Graph (Global & Dynamic Per Platform) -->
      <Meta property="og:type" content="website" />
      <Meta property="og:site_name" content="Muhamad Matin Portfolio" />
      <Meta property="og:locale" content="en_US" />
      <Meta property="og:url" :content="currentUrl" />
      <Meta property="og:image" :content="activeSeoImage.url" />
      <Meta
        property="og:image:secure_url"
        :content="activeSeoImage.secureUrl"
      />
      <Meta property="og:image:type" :content="activeSeoImage.type" />
      <Meta property="og:image:width" :content="String(activeSeoImage.width)" />
      <Meta
        property="og:image:height"
        :content="String(activeSeoImage.height)"
      />
      <Meta property="og:image:alt" :content="activeSeoImage.alt" />

      <!-- Twitter / X Card (Global & Dynamic Per Platform) -->
      <Meta name="twitter:card" content="summary_large_image" />
      <Meta name="twitter:image" :content="activeSeoImage.url" />
      <Meta name="twitter:image:alt" :content="activeSeoImage.alt" />
    </Head>

    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>
