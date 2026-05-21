<template>
  <div class="min-h-svh bg-gray-50 flex flex-col">
    <header class="bg-emerald-600 text-white px-4 py-3 flex items-center justify-between sticky top-0 z-50 shadow-md">
      <router-link to="/" class="flex items-center gap-2 no-underline text-white">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span class="font-bold text-lg">{{ t('app.title') }}</span>
      </router-link>
      <button
        @click="toggleLocale"
        class="text-sm bg-emerald-700 hover:bg-emerald-800 px-3 py-1 rounded-full transition-colors"
      >
        {{ t('language.switch') }}
      </button>
    </header>

    <main class="flex-1">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

function toggleLocale() {
  locale.value = locale.value === 'es' ? 'en' : 'es'
}
</script>
