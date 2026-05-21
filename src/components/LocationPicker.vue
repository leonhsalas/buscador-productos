<template>
  <div class="bg-white rounded-xl border border-gray-200 p-4">
    <div v-if="location.hasLocation && !showPicker" class="flex items-center justify-between">
      <div class="flex items-center gap-2 text-sm text-gray-600">
        <svg class="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
        </svg>
        <span class="font-medium">{{ location.displayName }}</span>
      </div>
      <button @click="showPicker = true" class="text-emerald-600 text-sm font-medium">
        {{ t('location.change') }}
      </button>
    </div>

    <div v-else>
      <button
        @click="handleDetectGPS"
        :disabled="location.status === 'detecting'"
        class="w-full flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 py-3 rounded-lg font-medium transition-colors mb-3 disabled:opacity-50"
      >
        <svg class="w-5 h-5" :class="{ 'animate-pulse': location.status === 'detecting' }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        {{ location.status === 'detecting' ? t('location.detecting') : t('location.detect') }}
      </button>

      <p v-if="location.error === 'denied'" class="text-red-500 text-sm mb-3 text-center">
        {{ t('location.denied') }}
      </p>

      <div class="relative">
        <label class="block text-sm text-gray-500 mb-1">{{ t('location.selectCity') }}</label>
        <select
          v-model="selectedCity"
          @change="onCitySelect"
          class="w-full py-2.5 px-3 rounded-lg border border-gray-300 bg-white text-base appearance-none"
        >
          <option value="" disabled>{{ t('location.selectCity') }}</option>
          <option v-for="c in cities" :key="c.name" :value="c.name">
            {{ c.name }}, {{ c.state }}
          </option>
        </select>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLocationStore } from '../stores/location.js'

const { t } = useI18n()
const location = useLocationStore()
const showPicker = ref(false)
const selectedCity = ref('')

const cities = [
  { name: 'Torreón', state: 'Coahuila', lat: 25.5428, lng: -103.4068 },
  { name: 'Gómez Palacio', state: 'Durango', lat: 25.5611, lng: -103.4956 },
  { name: 'Lerdo', state: 'Durango', lat: 25.5450, lng: -103.5236 },
  { name: 'Saltillo', state: 'Coahuila', lat: 25.4232, lng: -100.9922 },
  { name: 'Monterrey', state: 'Nuevo León', lat: 25.6866, lng: -100.3161 },
  { name: 'Chihuahua', state: 'Chihuahua', lat: 28.6353, lng: -106.0889 },
  { name: 'Durango', state: 'Durango', lat: 24.0277, lng: -104.6532 },
  { name: 'Ciudad de México', state: 'CDMX', lat: 19.4326, lng: -99.1332 },
  { name: 'Guadalajara', state: 'Jalisco', lat: 20.6597, lng: -103.3496 },
  { name: 'Puebla', state: 'Puebla', lat: 19.0414, lng: -98.2063 },
  { name: 'León', state: 'Guanajuato', lat: 21.1221, lng: -101.6820 },
  { name: 'Mérida', state: 'Yucatán', lat: 20.9674, lng: -89.5926 },
  { name: 'Querétaro', state: 'Querétaro', lat: 20.5888, lng: -100.3899 },
  { name: 'Aguascalientes', state: 'Aguascalientes', lat: 21.8853, lng: -102.2916 },
  { name: 'San Luis Potosí', state: 'San Luis Potosí', lat: 22.1565, lng: -100.9855 }
]

async function handleDetectGPS() {
  const success = await location.detectGPS()
  if (success) showPicker.value = false
}

function onCitySelect() {
  const city = cities.find(c => c.name === selectedCity.value)
  if (city) {
    location.setManualLocation(city.name, city.state, city.lat, city.lng)
    showPicker.value = false
  }
}
</script>
