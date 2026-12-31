export default defineAppConfig({
  global: {
    picture: {
      dark: 'https://github.com/fabianabarca.png',
      light: 'https://github.com/fabianabarca.png',
      alt: 'Fabián Abarca'
    },
    // PLACEHOLDER: replace with your scheduling link (e.g., Cal.com, Calendly)
    meetingLink: 'https://cal.com/',
    email: 'fabian.abarca@ucr.ac.cr',
    available: true
  },
  ui: {
    colors: {
      primary: 'blue',
      neutral: 'neutral'
    },
    pageHero: {
      slots: {
        container: 'py-18 sm:py-24 lg:py-32',
        title: 'mx-auto max-w-xl text-pretty text-3xl sm:text-4xl lg:text-5xl',
        description: 'mt-2 text-md mx-auto max-w-2xl text-pretty sm:text-md text-muted'
      }
    }
  },
  footer: {
    credits: `© ${new Date().getFullYear()} Fabián Abarca · SIMOVI, University of Costa Rica`,
    colorMode: false,
    links: [{
      'icon': 'i-simple-icons-github',
      'to': 'https://github.com/fabianabarca',
      'target': '_blank',
      'aria-label': 'Fabián Abarca on GitHub'
    }, {
      'icon': 'i-simple-icons-github',
      'to': 'https://github.com/simovilab',
      'target': '_blank',
      'aria-label': 'SIMOVI on GitHub'
    }, {
      'icon': 'i-simple-icons-googlescholar',
      'to': '#',
      'target': '_blank',
      'aria-label': 'Google Scholar (PLACEHOLDER)'
    }, {
      'icon': 'i-simple-icons-orcid',
      'to': '#',
      'target': '_blank',
      'aria-label': 'ORCID (PLACEHOLDER)'
    }, {
      'icon': 'i-simple-icons-linkedin',
      'to': '#',
      'target': '_blank',
      'aria-label': 'LinkedIn (PLACEHOLDER)'
    }]
  }
})
