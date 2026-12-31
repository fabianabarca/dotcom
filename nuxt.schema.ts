import { field, group } from '@nuxt/content/preview'

export default defineNuxtSchema({
  appConfig: {
    global: group({
      title: 'Website',
      description: 'Global website configuration',
      icon: 'lucide:settings',
      fields: {
        meetingLink: field({
          type: 'string',
          title: 'Meeting link',
          description: 'Your meeting link.',
          icon: 'lucide:calendar',
          default: 'https://cal.com/'
        }),
        available: field({
          type: 'boolean',
          title: 'Available',
          description: 'Your availability.',
          icon: 'lucide:check',
          default: true
        }),
        email: field({
          type: 'string',
          title: 'Email',
          description: 'Your email address.',
          icon: 'lucide:mail',
          default: 'fabian.abarca@ucr.ac.cr'
        }),
        name: field({
          type: 'string',
          title: 'Name',
          description: 'Full name, set as the homepage nameplate.',
          icon: 'lucide:signature',
          default: 'Fabián Abarca Calderón'
        }),
        portrait: group({
          title: 'Portrait',
          description: 'An authentic photograph for the homepage hero and the About page. Leave the source empty to show the monogram drawing instead.',
          icon: 'lucide:user',
          fields: {
            src: field({
              type: 'string',
              title: 'Source',
              description: 'Path or URL of the photograph.',
              icon: 'lucide:image',
              default: ''
            }),
            alt: field({
              type: 'string',
              title: 'Alt text',
              description: 'Text alternative for the photograph.',
              icon: 'lucide:text',
              default: 'Fabián Abarca Calderón'
            })
          }
        }),
        location: group({
          title: 'Location',
          description: 'Location line shown in the hero and footer.',
          icon: 'lucide:map-pin',
          fields: {
            label: field({
              type: 'string',
              title: 'Place',
              description: 'City and country.',
              icon: 'lucide:map-pin',
              default: 'San José, Costa Rica'
            }),
            coordinates: field({
              type: 'string',
              title: 'Coordinates',
              description: 'Latitude and longitude, as displayed.',
              icon: 'lucide:crosshair',
              default: '9.94° N, 84.05° W'
            })
          }
        })
      }
    }),
    ui: group({
      title: 'UI',
      description: 'UI Customization.',
      icon: 'i-mdi-palette-outline',
      fields: {
        colors: group({
          title: 'Colors',
          description: 'Manage main colors of your application',
          icon: 'i-mdi-palette-outline',
          fields: {
            primary: field({
              type: 'string',
              title: 'Primary',
              description: 'Primary color of your UI.',
              icon: 'i-mdi-palette-outline',
              default: 'cobalt',
              required: ['cobalt', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose']
            }),
            neutral: field({
              type: 'string',
              title: 'Neutral',
              description: 'Neutral color of your UI.',
              icon: 'i-mdi-palette-outline',
              default: 'ink',
              required: ['ink', 'slate', 'gray', 'zinc', 'neutral', 'stone']
            })
          }
        }),
        icons: group({
          title: 'Icons',
          description: 'Manage icons used in the application.',
          icon: 'i-mdi-application-settings-outline',
          fields: {
            search: field({
              type: 'icon',
              title: 'Search Bar',
              description: 'Icon to display in the search bar.',
              icon: 'i-mdi-magnify',
              default: 'i-lucide-search'
            }),
            dark: field({
              type: 'icon',
              title: 'Dark mode',
              description: 'Icon of color mode button for dark mode.',
              icon: 'i-mdi-moon-waning-crescent',
              default: 'i-lucide-moon'
            }),
            light: field({
              type: 'icon',
              title: 'Light mode',
              description: 'Icon of color mode button for light mode.',
              icon: 'i-mdi-white-balance-sunny',
              default: 'i-lucide-sun'
            }),
            external: field({
              type: 'icon',
              title: 'External Link',
              description: 'Icon for external link.',
              icon: 'i-mdi-arrow-top-right',
              default: 'i-lucide-external-link'
            }),
            chevron: field({
              type: 'icon',
              title: 'Chevron',
              description: 'Icon for chevron.',
              icon: 'i-mdi-chevron-down',
              default: 'i-lucide-chevron-down'
            }),
            hash: field({
              type: 'icon',
              title: 'Hash',
              description: 'Icon for hash anchors.',
              icon: 'i-ph-hash',
              default: 'i-lucide-hash'
            })
          }
        })
      }
    }),
    seo: group({
      title: 'SEO',
      description: 'SEO configuration.',
      icon: 'i-ph-app-window',
      fields: {
        siteName: field({
          type: 'string',
          title: 'Site Name',
          description: 'Name used in ogSiteName and used as second part of your page title (My page title - Nuxt UI Pro).',
          icon: 'i-mdi-web',
          default: []
        })
      }
    }),
    footer: group({
      title: 'Footer',
      description: 'Footer configuration.',
      icon: 'i-mdi-page-layout-footer',
      fields: {
        links: field({
          type: 'array',
          title: 'Links',
          description: 'Array of link object displayed in footer.',
          icon: 'i-mdi-link-variant',
          default: []
        })
      }
    })
  }
})
