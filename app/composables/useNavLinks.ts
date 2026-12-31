import type { NavigationMenuItem } from '@nuxt/ui'

// The order defines the folio (01, 02 …) shown in the contents index and page headers.
const sections = [
  { name: 'research', label: 'nav.research', icon: 'i-lucide-flask-conical' },
  { name: 'projects', label: 'nav.projects', icon: 'i-lucide-folder-git-2' },
  { name: 'publications', label: 'nav.publications', icon: 'i-lucide-book-open' },
  { name: 'teaching', label: 'nav.teaching', icon: 'i-lucide-graduation-cap' },
  { name: 'blog', label: 'nav.blog', icon: 'i-lucide-file-text' },
  { name: 'about', label: 'nav.about', icon: 'i-lucide-user' },
  { name: 'speaking', label: 'nav.talks', icon: 'i-lucide-mic' },
  { name: 'contact', label: 'nav.contact', icon: 'i-lucide-mail' }
] as const

export type SectionName = typeof sections[number]['name']

const primaryCount = 5

export function useSiteSections() {
  const { t } = useI18n()
  const localePath = useLocalePath()

  return computed(() => sections.map((section, index) => ({
    name: section.name,
    label: t(section.label),
    icon: section.icon,
    to: localePath(section.name),
    folio: String(index + 1).padStart(2, '0')
  })))
}

export function useNavLinks() {
  const { t } = useI18n()
  const localePath = useLocalePath()
  const siteSections = useSiteSections()

  return computed<NavigationMenuItem[]>(() => {
    const links = siteSections.value.map(({ label, icon, to }) => ({ label, icon, to }))
    return [
      { label: t('nav.home'), icon: 'i-lucide-home', to: localePath('index') },
      ...links.slice(0, primaryCount),
      { label: t('nav.more'), icon: 'i-lucide-ellipsis', children: links.slice(primaryCount) }
    ]
  })
}
