<template>
  <div
    class="bg-white rounded-xl border border-gray-200 overflow-hidden active:bg-gray-50 transition-colors"
    @click="$emit('select', product)"
  >
    <div class="flex gap-3 p-4">
      <img
        v-if="product.image"
        :src="product.image"
        :alt="product.name"
        class="w-20 h-20 object-contain rounded-lg bg-gray-100 flex-shrink-0"
        loading="lazy"
      />
      <div v-else class="w-20 h-20 rounded-lg bg-gray-100 flex-shrink-0 flex items-center justify-center">
        <svg class="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      </div>

      <div class="flex-1 min-w-0">
        <h3 class="font-medium text-gray-900 text-sm leading-tight line-clamp-2">{{ product.name }}</h3>
        <p v-if="product.brand" class="text-xs text-gray-500 mt-0.5">{{ product.brand }}</p>
        <p v-if="product.unit" class="text-xs text-gray-400">{{ product.unit }}</p>

        <div class="mt-2 flex items-end gap-2">
          <span class="text-xl font-bold text-emerald-600">${{ formatPrice(cheapestPrice.price) }}</span>
          <span class="text-xs text-gray-500 mb-0.5">{{ cheapestPrice.store || cheapestPrice.chain }}</span>
        </div>

        <p v-if="otherPricesCount > 0" class="text-xs text-gray-400 mt-1">
          {{ t('results.moreStores', otherPricesCount) }}
        </p>
      </div>
    </div>

    <div v-if="product.prices.length > 1" class="border-t border-gray-100 px-4 py-2 flex gap-3 overflow-x-auto">
      <div
        v-for="(price, i) in product.prices.slice(1, 4)"
        :key="i"
        class="flex items-center gap-1.5 text-xs text-gray-500 whitespace-nowrap"
      >
        <span class="font-medium">${{ formatPrice(price.price) }}</span>
        <span>{{ price.store || price.chain }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  product: { type: Object, required: true }
})

defineEmits(['select'])

const cheapestPrice = computed(() => props.product.prices[0] || { price: 0, chain: '' })
const otherPricesCount = computed(() => Math.max(0, props.product.prices.length - 1))

function formatPrice(price) {
  return Number(price).toFixed(2)
}
</script>
