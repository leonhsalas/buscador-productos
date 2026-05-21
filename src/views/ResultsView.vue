<template>
  <div class="px-4 py-4 max-w-lg mx-auto">
    <SearchBar :initial-query="searchStore.query" @search="handleSearch" />

    <div v-if="searchStore.status === 'loading'" class="mt-8 text-center">
      <div class="inline-flex items-center gap-2 text-emerald-600">
        <svg class="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <span class="text-sm">{{ t('search.searching') }}</span>
      </div>
    </div>

    <div v-else-if="searchStore.status === 'error'" class="mt-8 text-center">
      <p class="text-red-500 text-sm mb-3">{{ searchStore.error || t('common.error') }}</p>
      <button
        @click="searchStore.search(searchStore.query)"
        class="text-emerald-600 font-medium text-sm"
      >
        {{ t('common.retry') }}
      </button>
    </div>

    <div v-else-if="searchStore.status === 'done' && searchStore.results.length === 0" class="mt-8 text-center">
      <svg class="w-16 h-16 mx-auto mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <p class="text-gray-500 font-medium">{{ t('search.noResults', { query: searchStore.query }) }}</p>
      <p class="text-gray-400 text-sm mt-1">{{ t('search.tryAnother') }}</p>
    </div>

    <div v-else-if="searchStore.results.length > 0" class="mt-4 space-y-3">
      <ProductCard
        v-for="product in searchStore.results"
        :key="product.id"
        :product="product"
        @select="goToProduct"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useSearchStore } from '../stores/search.js'
import SearchBar from '../components/SearchBar.vue'
import ProductCard from '../components/ProductCard.vue'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const searchStore = useSearchStore()

function handleSearch(query) {
  router.replace({ query: { q: query } })
  searchStore.search(query)
}

function goToProduct(product) {
  router.push({ name: 'product', params: { id: product.id } })
}

onMounted(() => {
  const q = route.query.q
  if (q && q !== searchStore.query) {
    searchStore.search(q)
  }
})
</script>
