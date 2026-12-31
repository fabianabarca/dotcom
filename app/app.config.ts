export default defineAppConfig({
  global: {
    name: 'Fabián Abarca Calderón',
    email: 'fabian.abarca@ucr.ac.cr',
    // Set `src` to an authentic photograph (for example `/images/portrait.jpg`)
    // to show it in the homepage hero and on the About page.
    portrait: {
      src: '',
      alt: 'Fabián Abarca Calderón'
    },
    location: {
      label: 'San José, Costa Rica',
      coordinates: '9.94° N, 84.05° W'
    }
  },
  ui: {
    colors: {
      primary: 'cobalt',
      neutral: 'ink'
    },
    container: {
      base: 'px-5 sm:px-8 lg:px-10'
    },
    button: {
      slots: {
        base: 'rounded-none font-medium tracking-tight'
      },
      variants: {
        size: {
          md: { base: 'px-4 py-2.5 text-sm gap-2' },
          lg: { base: 'px-5 py-3 text-sm gap-2.5' }
        }
      }
    },
    accordion: {
      slots: {
        item: 'border-b border-default last:border-b',
        trigger: 'py-5 text-lg font-medium tracking-tight rounded-none hover:text-primary transition-colors',
        body: 'text-base pb-6 text-toned max-w-2xl'
      }
    },
    prose: {
      h2: {
        slots: {
          base: 'text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.025em] leading-[1.1]',
          leading: 'hidden lg:hidden',
          link: 'lg:after:hidden'
        }
      },
      h3: {
        slots: {
          base: 'text-xl font-semibold tracking-[-0.02em] mt-10 mb-3',
          leading: 'hidden lg:hidden',
          link: 'lg:after:hidden'
        }
      },
      p: {
        base: 'my-5 text-[1.0625rem] sm:text-lg leading-[1.65] text-default'
      },
      a: {
        base: 'text-highlighted font-normal border-b-0 underline decoration-1 underline-offset-[0.3em] decoration-primary hover:text-primary hover:decoration-2'
      },
      strong: {
        base: 'font-semibold text-highlighted'
      },
      ul: {
        base: 'list-none ps-0 my-6 border-t border-default'
      },
      li: {
        base: 'my-0 ps-0 py-3 border-b border-default text-[1.0625rem] leading-[1.6]'
      },
      blockquote: {
        base: 'border-s-0 ps-0 my-10 font-serif italic text-3xl leading-[1.15] text-highlighted'
      }
    }
  },
  footer: {
    links: [{
      label: 'GitHub',
      to: 'https://github.com/fabianabarca'
    }, {
      label: 'SIMOVI on GitHub',
      to: 'https://github.com/simovilab'
    }]
  }
})
