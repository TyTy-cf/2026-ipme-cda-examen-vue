<script setup lang="ts">
import { ref, defineEmits } from 'vue'
import type { IRegion } from './interfaces/IRegion'
import { fetchUrl } from './services/utils'

const refRegions = ref<IRegion[]>([])
const refSelectedRegion = ref<string | null>(null)

const error = ref(false)
const loading = ref(true)

fetchUrl<IRegion[]>('https://geo.api.gouv.fr/regions')
  .then((regions) => {
    refRegions.value = regions
  })
  .catch(() => {
    error.value = true
  })
  .finally(() => {
    loading.value = false
  })

const emit = defineEmits<{
  (e: 'region-selected', regionCode: string): void
}>()

function selectRegion(regionCode: string) {
  refSelectedRegion.value = regionCode
  emit('region-selected', regionCode)
}
</script>

<template>
  <div class="container">
    <p v-if="loading">Chargement en cours...</p>
    <p v-else-if="error" role="alert">it's broken</p>
    <ul v-else class="list-group">
      <li class="list-group-item active">Liste des régions</li>
      <li v-for="region in refRegions" :key="region.code" class="list-group-item">
        <a href="#" @click.prevent="selectRegion(region.code)">
          {{ region.nom }} ({{ region.code }})
        </a>
      </li>
    </ul>
  </div>
</template>
