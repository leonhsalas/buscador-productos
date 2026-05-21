<template>
  <div class="px-4 py-6 max-w-lg mx-auto">
    <div class="text-center mb-6">
      <div class="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
        <svg class="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
        </svg>
      </div>
      <p class="text-gray-500 text-sm">{{ t('app.subtitle') }}</p>
    </div>

    <div class="space-y-4">
      <LocationPicker />
      <SearchBar @search="handleSearch" />
    </div>

    <div v-if="!location.hasLocation" class="mt-8 text-center text-gray-400 text-sm">
      <svg class="w-12 h-12 mx-auto mb-2 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
      <p>{{ t('location.selectCity') }}</p>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useLocationStore } from '../stores/location.js'
import { useSearchStore } from '../stores/search.js'
import SearchBar from '../components/SearchBar.vue'
import LocationPicker from '../components/LocationPicker.vue'

const { t } = useI18n()
const router = useRouter()
const location = useLocationStore()
const searchStore = useSearchStore()

function handleSearch(query) {
  searchStore.search(query)
  router.push({ name: 'results', query: { q: query } })
}
</script>
