import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const createBaseSchema = () => z.object({
  title: z.string(),
  description: z.string()
})

const createButtonSchema = () => z.object({
  label: z.string(),
  icon: z.string().optional(),
  to: z.string().optional(),
  color: z.enum(['primary', 'neutral', 'success', 'warning', 'error', 'info']).optional(),
  size: z.enum(['xs', 'sm', 'md', 'lg', 'xl']).optional(),
  variant: z.enum(['solid', 'outline', 'subtle', 'soft', 'ghost', 'link']).optional(),
  target: z.enum(['_blank', '_self']).optional()
})

const createImageSchema = () => z.object({
  src: z.string().editor({ input: 'media' }),
  alt: z.string()
})

const createAuthorSchema = () => z.object({
  name: z.string(),
  description: z.string().optional(),
  username: z.string().optional(),
  twitter: z.string().optional(),
  to: z.string().optional(),
  avatar: createImageSchema().optional()
})

const locales = ['es', 'en', 'pt']

const createCollections = (locale: string) => ({
  [`index_${locale}`]: defineCollection({
    type: 'page',
    source: { include: `${locale}/index.yml`, prefix: '' },
    schema: z.object({
      hero: z.object({
        links: z.array(createButtonSchema()),
        images: z.array(createImageSchema())
      }),
      about: createBaseSchema(),
      experience: createBaseSchema().extend({
        items: z.array(z.object({
          date: z.string(),
          position: z.string(),
          company: z.object({
            name: z.string(),
            url: z.string(),
            logo: z.string().editor({ input: 'icon' }),
            color: z.string()
          })
        }))
      }),
      lab: createBaseSchema().extend({
        links: z.array(createButtonSchema()),
        areas: z.array(z.object({
          title: z.string(),
          description: z.string(),
          icon: z.string().editor({ input: 'icon' })
        }))
      }),
      blog: createBaseSchema(),
      faq: createBaseSchema().extend({
        categories: z.array(
          z.object({
            title: z.string().nonempty(),
            questions: z.array(
              z.object({
                label: z.string().nonempty(),
                content: z.string().nonempty()
              })
            )
          }))
      })
    })
  }),
  [`projects_${locale}`]: defineCollection({
    type: 'data',
    source: `${locale}/projects/*.yml`,
    schema: z.object({
      title: z.string().nonempty(),
      description: z.string().nonempty(),
      image: z.string().nonempty().editor({ input: 'media' }),
      url: z.string().nonempty(),
      tags: z.array(z.string()),
      status: z.enum(['in-progress', 'exploratory', 'completed']).optional(),
      date: z.date()
    })
  }),
  [`blog_${locale}`]: defineCollection({
    type: 'page',
    source: { include: `${locale}/blog/*.md`, prefix: '/blog' },
    schema: z.object({
      draft: z.boolean().default(false),
      rawbody: z.string(),
      minRead: z.number(),
      date: z.date(),
      image: z.string().nonempty().editor({ input: 'media' }),
      author: createAuthorSchema()
    })
  }),
  [`pages_${locale}`]: defineCollection({
    type: 'page',
    source: ['research', 'projects', 'publications', 'teaching', 'blog', 'contact'].map(name => ({ include: `${locale}/${name}.yml`, prefix: '' })),
    schema: z.object({
      links: z.array(createButtonSchema()),
      content: z.string().optional(),
      publications: z.array(z.object({
        type: z.enum(['journal', 'conference', 'report', 'thesis', 'software']),
        title: z.string(),
        authors: z.string(),
        venue: z.string(),
        year: z.number(),
        url: z.string().optional()
      })).optional(),
      courses: z.array(z.object({
        code: z.string(),
        title: z.string(),
        institution: z.string(),
        period: z.string(),
        description: z.string(),
        url: z.string().optional()
      })).optional()
    })
  }),
  [`speaking_${locale}`]: defineCollection({
    type: 'page',
    source: { include: `${locale}/speaking.yml`, prefix: '' },
    schema: z.object({
      links: z.array(createButtonSchema()),
      content: z.string().optional(),
      events: z.array(z.object({
        category: z.enum(['conference', 'talk', 'podcast']),
        title: z.string(),
        date: z.date(),
        location: z.string(),
        url: z.string().optional()
      }))
    })
  }),
  [`about_${locale}`]: defineCollection({
    type: 'page',
    source: { include: `${locale}/about.yml`, prefix: '' },
    schema: z.object({
      content: z.string(),
      draftContent: z.string().optional(),
      images: z.array(createImageSchema())
    })
  })
})

export default defineContentConfig({
  collections: Object.assign({}, ...locales.map(createCollections))
})
