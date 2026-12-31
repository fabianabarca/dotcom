<script setup lang="ts">
const route = useRoute()
const { locale, t } = useI18n()
const localePath = useLocalePath()

const postPath = `/blog/${[route.params.slug].flat().join('/')}`

const { data: page } = await useAsyncData(`${locale.value}-${postPath}`, () =>
  queryCollection(localeCollection('blog', locale.value)).where('draft', '=', false).path(postPath).first()
)
if (!page.value) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
const { data: surround } = await useAsyncData(`${locale.value}-${postPath}-surround`, () =>
  queryCollectionItemSurroundings(localeCollection('blog', locale.value), postPath, {
    fields: ['description']
  }).where('draft', '=', false).then(items => items.map(item => item && { ...item, path: localePath(item.path) }))
)

const title = page.value?.seo?.title || page.value?.title
const image = computed(() => page.value?.image && !page.value.image.includes('picsum.photos') ? page.value.image : undefined)
const description = page.value?.seo?.description || page.value?.description

useSeoMeta({
  title,
  description,
  ogDescription: description,
  ogTitle: title,
  ogImage: image.value,
  twitterImage: image.value
})

const root = useTemplateRef<HTMLElement>('root')

useIntro(root, 'article', ({ add }) => {
  add('rule', 'rule', 0)
  add('deck', 'rise', 140, { duration: MOTION.intro })
})

const articleLink = computed(() => `${window?.location}`)

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString(locale.value, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
  })
}
</script>

<template>
  <article
    v-if="page"
    ref="root"
  >
    <UContainer class="pt-6 md:pt-8">
      <nav
        :aria-label="t('breadcrumb')"
        class="flex items-baseline gap-2 annotation text-muted"
      >
        <NuxtLink
          :to="localePath('index')"
          class="transition-colors hover:text-primary"
        >
          {{ t('nav.home') }}
        </NuxtLink>
        <span aria-hidden="true">/</span>
        <NuxtLink
          :to="localePath('blog')"
          class="text-highlighted transition-colors hover:text-primary"
        >
          {{ t('blog.back') }}
        </NuxtLink>
      </nav>

      <header class="mt-12 md:mt-20">
        <p class="flex items-center gap-3 annotation text-muted">
          <time
            v-if="page.date"
            :datetime="new Date(page.date).toISOString().slice(0, 10)"
          >{{ formatDate(page.date) }}</time>
          <span
            v-if="page.date && page.minRead"
            aria-hidden="true"
          >·</span>
          <span v-if="page.minRead">{{ t('blog.minRead', { n: page.minRead }) }}</span>
        </p>
        <h1 class="mt-6 max-w-[18ch] font-serif text-[clamp(2.75rem,7vw,6rem)] leading-[0.98] tracking-[-0.02em] text-highlighted">
          {{ page.title }}
        </h1>
      </header>

      <div
        data-intro="rule"
        class="mt-10 h-px bg-inverted md:mt-14"
      />

      <div class="grid-editorial gap-y-10 pt-6 md:pt-8">
        <aside class="col-span-4 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 annotation text-muted md:col-span-4 md:block md:space-y-3 lg:sticky lg:top-[calc(var(--ui-header-height)+1.5rem)] lg:self-start">
          <p
            v-if="page.author?.name"
            class="text-highlighted"
          >
            {{ t('blog.by', { name: page.author.name }) }}
          </p>
          <button
            type="button"
            class="cursor-pointer uppercase underline decoration-(--ui-border-accented) underline-offset-4 transition-colors hover:text-primary"
            @click="copyToClipboard(articleLink, t('blog.linkCopied'))"
          >
            {{ t('blog.copyLink') }}
          </button>
        </aside>

        <div class="col-span-4 md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-6">
          <p
            data-intro="deck"
            class="max-w-2xl text-deck text-toned"
          >
            {{ page.description }}
          </p>
          <NuxtImg
            v-if="image"
            :src="image"
            :alt="page.title"
            class="mt-10 aspect-16/9 w-full object-cover"
          />
          <div class="prose-article mt-10 max-w-[42rem]">
            <AppMarkdown
              v-if="page.rawbody"
              :value="page.rawbody"
            />
          </div>
          <UContentSurround
            :surround
            class="mt-16"
            :ui="{
              link: 'px-0 py-6 border-0 border-t border-inverted hover:bg-transparent',
              linkLeading: 'rounded-none ring-0 bg-transparent p-0 group-hover:bg-transparent',
              linkTitle: 'text-lg tracking-tight'
            }"
          />
        </div>
      </div>
    </UContainer>
  </article>
</template>
