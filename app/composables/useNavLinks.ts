import type { NavigationMenuItem } from '@nuxt/ui'

export function useNavLinks() {
  const { t } = useI18n()
  const localePath = useLocalePath()

  return computed<NavigationMenuItem[]>(() => [
    { label: t('nav.home'), icon: 'i-lucide-home', to: localePath('index') },
    { label: t('nav.research'), icon: 'i-lucide-flask-conical', to: localePath('projects') },
    { label: t('nav.publications'), icon: 'i-lucide-book-open', to: localePath('publications') },
    { label: t('nav.teaching'), icon: 'i-lucide-graduation-cap', to: localePath('teaching') },
    { label: t('nav.blog'), icon: 'i-lucide-file-text', to: localePath('blog') },
    { label: t('nav.talks'), icon: 'i-lucide-mic', to: localePath('speaking') },
    { label: t('nav.about'), icon: 'i-lucide-user', to: localePath('about') }
  ])
}
