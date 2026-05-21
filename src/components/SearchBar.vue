<template>
  <form @submit.prevent="onSubmit" class="flex gap-2">
    <div class="relative flex-1">
      <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        ref="inputRef"
        v-model="localQuery"
        type="search"
        :placeholder="t('search.placeholder')"
        class="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none text-base bg-white"
        enterkeyhint="search"
        autocomplete="off"
      />
    </div>
    <button
      type="submit"
      :disabled="!localQuery.trim()"
      class="bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 text-white px-5 py-3 rounded-xl font-medium transition-colors text-base"
    >
      {{ t('search.button') }}
    </button>
  </form>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const emit = defineEmits(['search'])
const props = defineProps({ initialQuery: { type: String, default: '' } })

const localQuery = ref(props.initialQuery)
const inputRef = ref(null)

function onSubmit() {
  const q = localQuery.value.trim()
  if (q) emit('search', q)
}

onMounted(() => {
  if (!props.initialQuery) inputRef.value?.focus()
})
</script>
