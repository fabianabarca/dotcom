<script setup lang="ts">
const { footer, global } = useAppConfig()
const { t } = useI18n()
const localePath = useLocalePath()
const getRouteBaseName = useRouteBaseName()
const route = useRoute()
const sections = useSiteSections()

// The contact page already carries the same invitation.
const showInvitation = computed(() => getRouteBaseName(route) !== 'contact')

const root = useTemplateRef<HTMLElement>('root')

useReveal(root)
</script>

<template>
  <footer
    ref="root"
    class="mt-(--space-section)"
  >
    <section
      v-if="showInvitation"
      class="bg-(--band-bg) text-(--band-text)"
    >
      <UContainer
        data-reveal
        class="section-y"
      >
        <p
          data-reveal-part="fade"
          class="annotation"
        >
          {{ t('footer.cta.label') }}
        </p>
        <h2
          data-reveal-part
          class="mt-6 text-headline"
        >
          <HeadlineText :text="t('footer.cta.title')" />
        </h2>
        <div
          data-reveal-part
          class="mt-10 flex flex-wrap items-baseline gap-x-10 gap-y-4 md:mt-14"
        >
          <a
            :href="`mailto:${global.email}`"
            class="group inline-flex items-baseline gap-3 text-deck underline decoration-1 underline-offset-[0.3em] decoration-current/40 transition-[text-decoration-color] hover:decoration-current focus-visible:outline-current"
          >
            {{ global.email }}
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-5 shrink-0 self-center transition-transform duration-200 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5"
            />
          </a>
          <NuxtLink
            :to="localePath('contact')"
            class="annotation underline decoration-current/40 underline-offset-4 transition-[text-decoration-color] hover:decoration-current focus-visible:outline-current"
          >
            {{ t('footer.cta.more') }}
          </NuxtLink>
        </div>
      </UContainer>
    </section>

    <UContainer>
      <div
        class="grid-editorial gap-y-10 py-12 lg:py-16"
        :class="{ 'border-t border-inverted': !showInvitation }"
      >
        <div class="col-span-4 md:col-span-5">
          <AppLogo class="h-8 w-auto text-primary" />
          <p class="mt-5 text-xl font-semibold tracking-tight text-highlighted">
            {{ global.name }}
          </p>
          <p class="mt-1 annotation text-muted">
            {{ t('site.disciplines') }}
          </p>
        </div>

        <nav
          class="col-span-2 md:col-span-3 md:col-start-7"
          :aria-label="t('footer.index')"
        >
          <p class="annotation text-muted">
            {{ t('footer.index') }}
          </p>
          <ul class="mt-4 space-y-1.5 text-sm">
            <li
              v-for="section in sections"
              :key="section.name"
            >
              <NuxtLink
                :to="section.to"
                class="group inline-flex items-baseline gap-3 text-default transition-colors hover:text-primary"
              >
                <span class="annotation text-dimmed transition-colors group-hover:text-primary group-focus-visible:text-primary">{{ section.folio }}</span>
                {{ section.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="col-span-2 md:col-span-3">
          <p class="annotation text-muted">
            {{ t('footer.elsewhere') }}
          </p>
          <ul class="mt-4 space-y-1.5 text-sm">
            <li
              v-for="link in footer.links"
              :key="link.to"
            >
              <a
                :href="link.to"
                target="_blank"
                rel="noopener noreferrer"
                class="group inline-flex items-center gap-1.5 text-default transition-colors hover:text-primary"
              >
                {{ link.label }}
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-3.5 text-dimmed transition duration-200 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5"
                />
              </a>
            </li>
          </ul>

          <p class="mt-8 annotation text-muted">
            {{ t('footer.colophon.title') }}
          </p>
          <p class="mt-4 text-sm text-muted">
            {{ t('footer.colophon.text') }}
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-default pb-8 pt-5 annotation text-muted">
        <span>{{ t('footer.credits', { year: new Date().getFullYear() }) }}</span>
        <span v-if="global.location">{{ global.location.label }} · {{ global.location.coordinates }}</span>
        <a
          href="#top"
          class="group inline-flex gap-1.5 transition-colors hover:text-primary"
        >
          {{ t('footer.top') }}
          <span
            class="transition-transform duration-200 ease-editorial group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5"
            aria-hidden="true"
          >↑</span>
        </a>
      </div>
    </UContainer>
  </footer>
</template>
