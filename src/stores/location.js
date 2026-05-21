import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useLocationStore = defineStore('location', () => {
  const lat = ref(null)
  const lng = ref(null)
  const city = ref('')
  const state = ref('')
  const status = ref('idle')
  const error = ref('')

  const hasLocation = computed(() => lat.value !== null && lng.value !== null)

  const displayName = computed(() => {
    if (city.value && state.value) return `${city.value}, ${state.value}`
    if (city.value) return city.value
    return ''
  })

  async function detectGPS() {
    if (!navigator.geolocation) {
      error.value = 'Geolocation not supported'
      status.value = 'error'
      return false
    }

    status.value = 'detecting'
    error.value = ''

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          lat.value = position.coords.latitude
          lng.value = position.coords.longitude
          await reverseGeocode()
          status.value = 'ready'
          resolve(true)
        },
        (err) => {
          error.value = err.code === 1 ? 'denied' : 'error'
          status.value = 'error'
          resolve(false)
        },
        { enableHighAccuracy: false, timeout: 10000 }
      )
    })
  }

  async function reverseGeocode() {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat.value}&lon=${lng.value}&format=json&accept-language=es`,
        { headers: { 'User-Agent': 'BuscadorProductos/1.0' } }
      )
      const data = await res.json()
      city.value = data.address?.city || data.address?.town || data.address?.municipality || ''
      state.value = data.address?.state || ''
    } catch {
      // keep coordinates even if geocoding fails
    }
  }

  function setManualLocation(cityName, stateName, latitude, longitude) {
    city.value = cityName
    state.value = stateName
    lat.value = latitude
    lng.value = longitude
    status.value = 'ready'
    error.value = ''
  }

  return {
    lat, lng, city, state, status, error,
    hasLocation, displayName,
    detectGPS, setManualLocation
  }
})
