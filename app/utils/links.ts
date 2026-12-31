import type { NavigationMenuItem } from '@nuxt/ui'

export const navLinks: NavigationMenuItem[] = [{
  label: 'Home',
  icon: 'i-lucide-home',
  to: '/'
}, {
  label: 'Research',
  icon: 'i-lucide-flask-conical',
  to: '/projects'
}, {
  label: 'Publications',
  icon: 'i-lucide-book-open',
  to: '/publications'
}, {
  label: 'Teaching',
  icon: 'i-lucide-graduation-cap',
  to: '/teaching'
}, {
  label: 'Blog',
  icon: 'i-lucide-file-text',
  to: '/blog'
}, {
  label: 'Talks',
  icon: 'i-lucide-mic',
  to: '/speaking'
}, {
  label: 'About',
  icon: 'i-lucide-user',
  to: '/about'
}]
