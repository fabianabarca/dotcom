export async function useSiteSearch() {
  const { locale } = useI18n()

  const [{ data: navigation }, { data: files }] = await Promise.all([
    useAsyncData(`navigation-${locale.value}`, () => {
      return Promise.all([
        queryCollectionNavigation(localeCollection('blog', locale.value))
      ])
    }, {
      transform: data => data.flat(),
      watch: [locale]
    }),
    useLazyAsyncData(`search-${locale.value}`, () => {
      return Promise.all([
        queryCollectionSearchSections(localeCollection('blog', locale.value))
      ])
    }, {
      server: false,
      transform: data => data.flat(),
      watch: [locale]
    })
  ])

  return { navigation, files }
}
