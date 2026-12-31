<script setup lang="ts">
const { footer, global } = useAppConfig()
const { t } = useI18n()
const localePath = useLocalePath()
const getRouteBaseName = useRouteBaseName()
const route = useRoute()
const sections = useSiteSections()

// The contact page already carries the same invitation.
const showInvitation = computed(() => getRouteBaseName(route) !== 'contact')
</script>

<template>
  <footer class="mt-(--space-section)">
    <section
      v-if="showInvitation"
      class="bg-(--band-bg) text-(--band-text)"
    >
      <UContainer class="section-y">
        <p class="annotation opacity-80">
          {{ t('footer.cta.label') }}
        </p>
        <h2 class="mt-6 text-headline">
          <HeadlineText :text="t('footer.cta.title')" />
        </h2>
        <div class="mt-10 flex flex-wrap items-baseline gap-x-10 gap-y-4 md:mt-14">
          <a
            :href="`mailto:${global.email}`"
            class="group inline-flex items-baseline gap-3 text-deck underline decoration-1 underline-offset-[0.3em] decoration-current/40 transition-[text-decoration-color] hover:decoration-current focus-visible:outline-current"
          >
            {{ global.email }}
            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-5 shrink-0 self-center transition-transform duration-300 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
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
                class="inline-flex items-baseline gap-3 text-default transition-colors hover:text-primary"
              >
                <span class="annotation text-dimmed">{{ section.folio }}</span>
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
                class="inline-flex items-center gap-1.5 text-default transition-colors hover:text-primary"
              >
                {{ link.label }}
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-3.5 text-dimmed"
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
          class="transition-colors hover:text-primary"
        >
          {{ t('footer.top') }} ↑
        </a>
      </div>
    </UContainer>
  </footer>
</template>
