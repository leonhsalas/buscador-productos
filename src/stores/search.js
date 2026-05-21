import { defineStore } from 'pinia'
import { ref } from 'vue'
import { searchProducts } from '../services/api.js'
import { useLocationStore } from './location.js'

export const useSearchStore = defineStore('search', () => {
  const query = ref('')
  const results = ref([])
  const status = ref('idle')
  const error = ref('')

  async function search(q) {
    if (!q || q.trim().length < 2) return

    query.value = q.trim()
    status.value = 'loading'
    error.value = ''
    results.value = []

    try {
      const location = useLocationStore()
      const data = await searchProducts(query.value, location.lat, location.lng)
      results.value = data.products || []
      status.value = 'done'
    } catch (err) {
      error.value = err.message
      status.value = 'error'
    }
  }

  function clear() {
    query.value = ''
    results.value = []
    status.value = 'idle'
    error.value = ''
  }

  return { query, results, status, error, search, clear }
})
