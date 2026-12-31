// Collections are generated per locale (e.g. `index_es`), all with the same schema.
export type ContentLocale = 'es' | 'en' | 'pt'

export function localeCollection<T extends string>(name: T, locale: string) {
  return `${name}_${locale as ContentLocale}` as const
}
