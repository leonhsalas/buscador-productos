<template>
  <div class="px-4 py-4 max-w-lg mx-auto">
    <button @click="$router.back()" class="flex items-center gap-1 text-emerald-600 text-sm font-medium mb-4">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      {{ t('common.back') }}
    </button>

    <div v-if="product" class="space-y-4">
      <div class="bg-white rounded-xl border border-gray-200 p-4">
        <div class="flex gap-4">
          <img
            v-if="product.image"
            :src="product.image"
            :alt="product.name"
            class="w-24 h-24 object-contain rounded-lg bg-gray-100 flex-shrink-0"
          />
          <div>
            <h1 class="text-lg font-bold text-gray-900 leading-tight">{{ product.name }}</h1>
            <p v-if="product.brand" class="text-sm text-gray-500 mt-1">{{ product.brand }}</p>
            <p v-if="product.unit" class="text-xs text-gray-400 mt-0.5">{{ product.unit }}</p>
          </div>
        </div>
      </div>

      <div>
        <h2 class="text-sm font-semibold text-gray-700 mb-2 px-1">{{ t('stores.allPrices') }}</h2>
        <div class="space-y-2">
          <div
            v-for="(price, i) in product.prices"
            :key="i"
            class="bg-white rounded-xl border p-4 flex items-center justify-between"
            :class="i === 0 ? 'border-emerald-300 bg-emerald-50' : 'border-gray-200'"
          >
            <div>
              <p class="font-medium text-gray-900 text-sm">{{ price.chain }}</p>
              <p v-if="price.store" class="text-xs text-gray-500">{{ price.store }}</p>
              <p v-if="price.distance" class="text-xs text-gray-400 mt-0.5">{{ price.distance }}</p>
            </div>
            <div class="text-right">
              <span class="text-xl font-bold" :class="i === 0 ? 'text-emerald-600' : 'text-gray-700'">
                ${{ formatPrice(price.price) }}
              </span>
              <p v-if="i === 0" class="text-xs text-emerald-600 font-medium">{{ t('results.cheapestAt') }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="mt-8 text-center text-gray-400">
      <p>{{ t('common.loading') }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useSearchStore } from '../stores/search.js'

const { t } = useI18n()
const route = useRoute()
const searchStore = useSearchStore()

const product = computed(() => {
  return searchStore.results.find(p => p.id === route.params.id)
})

function formatPrice(price) {
  return Number(price).toFixed(2)
}
</script>
